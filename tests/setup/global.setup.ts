import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { expect, test as setup } from '@playwright/test';
import { purgeStaleCustomerCarts } from '@api/cleanup.helper';
import { ENV } from '@config/env.config';

const authDir = path.resolve(process.cwd(), '.auth');
const customerAuthFile = path.join(authDir, 'customer.json');
const adminAuthFile = path.join(authDir, 'admin.json');

setup('authenticate roles and sanitize customer state', async ({ request }) => {
  fs.mkdirSync(authDir, { recursive: true });

  // 1. Attempt primary Customer login; auto-provision a fresh customer if shared account is locked (423)
  let customerEmail = ENV.customerEmail;
  let customerPassword = ENV.customerPassword;

  let customerLogin = await request.post(`${ENV.apiURL}/users/login`, {
    data: { email: customerEmail, password: customerPassword },
  });

  if (customerLogin.status() === 423 || customerLogin.status() === 401) {
    const suffix = crypto.randomUUID().slice(0, 8);
    customerEmail = `e2e.customer.${suffix}@example.com`;
    customerPassword = `Pass!${suffix}99`;

    const registerRes = await request.post(`${ENV.apiURL}/users/register`, {
      data: {
        first_name: 'E2E',
        last_name: 'Customer',
        address: {
          street: '123 Test Street',
          city: 'Testville',
          state: 'CA',
          country: 'US',
          postal_code: '90210',
        },
        phone: '5551234567',
        dob: '1990-01-01',
        password: customerPassword,
        email: customerEmail,
      },
    });
    expect(
      registerRes.ok(),
      `Fallback customer registration failed (${registerRes.status()}): ${await registerRes.text()}`
    ).toBeTruthy();

    customerLogin = await request.post(`${ENV.apiURL}/users/login`, {
      data: { email: customerEmail, password: customerPassword },
    });
  }

  expect(
    customerLogin.ok(),
    `Customer login failed (${customerLogin.status()}): ${await customerLogin.text()}`
  ).toBeTruthy();

  const { access_token: customerToken } = await customerLogin.json();
  await purgeStaleCustomerCarts(request, ENV.apiURL, customerToken);

  fs.writeFileSync(
    customerAuthFile,
    JSON.stringify({
      cookies: [],
      origins: [
        {
          origin: ENV.baseURL,
          localStorage: [{ name: 'auth-token', value: customerToken }],
        },
      ],
    })
  );

  // 2. Authenticate Admin via API & persist storageState
  const adminLogin = await request.post(`${ENV.apiURL}/users/login`, {
    data: { email: ENV.adminEmail, password: ENV.adminPassword },
  });
  expect(
    adminLogin.ok(),
    `Admin login failed (${adminLogin.status()}): ${await adminLogin.text()}`
  ).toBeTruthy();

  const { access_token: adminToken } = await adminLogin.json();

  fs.writeFileSync(
    adminAuthFile,
    JSON.stringify({
      cookies: [],
      origins: [
        {
          origin: ENV.baseURL,
          localStorage: [{ name: 'auth-token', value: adminToken }],
        },
      ],
    })
  );
});
