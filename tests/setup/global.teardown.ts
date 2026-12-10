import { expect, test as teardown } from '@playwright/test';
import { sweepE2EBrands } from '@api/cleanup.helper';
import { ENV } from '@config/env.config';

teardown('sweep orphaned e2e test records', async ({ request }) => {
  const adminLogin = await request.post(`${ENV.apiURL}/users/login`, {
    data: { email: ENV.adminEmail, password: ENV.adminPassword },
  });
  expect(adminLogin.ok()).toBeTruthy();

  const { access_token: adminToken } = await adminLogin.json();
  await sweepE2EBrands(request, ENV.apiURL, adminToken);
});
