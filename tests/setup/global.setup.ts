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

  const customerLogin = await request.post(`${ENV.apiURL}/users/login`, {
    data: { email: ENV.customerEmail, password: ENV.customerPassword },
  });
  expect(customerLogin.ok()).toBeTruthy();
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

  const adminLogin = await request.post(`${ENV.apiURL}/users/login`, {
    data: { email: ENV.adminEmail, password: ENV.adminPassword },
  });
  expect(adminLogin.ok()).toBeTruthy();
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
