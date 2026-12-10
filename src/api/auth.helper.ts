import crypto from 'node:crypto';
import { APIRequestContext } from '@playwright/test';
import { ENV } from '@config/env.config';

export async function loginWithCustomerFallback(request: APIRequestContext): Promise<string> {
  let customerEmail = ENV.customerEmail;
  let customerPassword = ENV.customerPassword;

  let loginRes = await request.post(`${ENV.apiURL}/users/login`, {
    data: { email: customerEmail, password: customerPassword },
  });

  if (loginRes.status() === 423 || loginRes.status() === 401) {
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

    if (!registerRes.ok()) {
      throw new Error(
        `Fallback customer registration failed (${registerRes.status()}): ${await registerRes.text()}`
      );
    }

    loginRes = await request.post(`${ENV.apiURL}/users/login`, {
      data: { email: customerEmail, password: customerPassword },
    });
  }

  if (!loginRes.ok()) {
    throw new Error(`Customer login failed (${loginRes.status()}): ${await loginRes.text()}`);
  }

  const { access_token } = await loginRes.json();
  return access_token;
}

export async function loginAsAdmin(request: APIRequestContext): Promise<string> {
  const loginRes = await request.post(`${ENV.apiURL}/users/login`, {
    data: { email: ENV.adminEmail, password: ENV.adminPassword },
  });

  if (!loginRes.ok()) {
    throw new Error(`Admin login failed (${loginRes.status()}): ${await loginRes.text()}`);
  }

  const { access_token } = await loginRes.json();
  return access_token;
}
