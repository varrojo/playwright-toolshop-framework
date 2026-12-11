import crypto from 'node:crypto';
import { test as base } from '@playwright/test';
import { Brand, BrandsApi } from '@api/brands.api';
import { E2E_PREFIX } from '@api/cleanup.helper';
import { ENV } from '@config/env.config';

export interface ApiFixtures {
  publicBrandsApi: BrandsApi;
  adminBrandsApi: BrandsApi;
  ephemeralBrand: Brand;
}

export const test = base.extend<ApiFixtures>({
  publicBrandsApi: async ({ request }, use) => {
    await use(new BrandsApi(request, ENV.apiURL));
  },

  adminBrandsApi: async ({ request }, use) => {
    const loginRes = await request.post(`${ENV.apiURL}/users/login`, {
      data: {
        email: ENV.adminEmail,
        password: ENV.adminPassword,
      },
    });
    const { access_token: token } = await loginRes.json();
    await use(new BrandsApi(request, ENV.apiURL, token));
  },

  ephemeralBrand: async ({ adminBrandsApi }, use) => {
    const uniqueSuffix = crypto.randomUUID().slice(0, 8);
    const payload = {
      name: `${E2E_PREFIX}brand-${uniqueSuffix}`,
      slug: `${E2E_PREFIX}brand-${uniqueSuffix}`,
    };

    const createRes = await adminBrandsApi.create(payload);
    const created: Brand = await createRes.json();

    await use(created);

    if (created?.id) {
      await adminBrandsApi.delete(created.id).catch(() => {});
    }
  },
});
