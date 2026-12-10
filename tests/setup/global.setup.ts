import fs from 'node:fs';
import path from 'node:path';
import { expect, test as setup } from '@playwright/test';
import { loginAsAdmin, loginWithCustomerFallback } from '@api/auth.helper';
import { purgeStaleCustomerCarts } from '@api/cleanup.helper';
import { ENV } from '@config/env.config';

const authDir = path.resolve(process.cwd(), 'playwright/.auth');
const customerAuthFile = path.join(authDir, 'customer.json');
const adminAuthFile = path.join(authDir, 'admin.json');

setup('authenticate roles and sanitize customer state', async ({ request }) => {
  fs.mkdirSync(authDir, { recursive: true });

  const customerToken = await loginWithCustomerFallback(request);
  expect(customerToken).toBeTruthy();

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

  const adminToken = await loginAsAdmin(request);
  expect(adminToken).toBeTruthy();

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
