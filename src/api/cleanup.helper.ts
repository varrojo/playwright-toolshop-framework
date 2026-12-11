import { APIRequestContext } from '@playwright/test';
import { BrandsApi } from './brands.api';

export const E2E_PREFIX = 'e2e-';

export async function purgeStaleCustomerCarts(
  request: APIRequestContext,
  apiURL: string,
  customerToken: string
): Promise<void> {
  const headers = { Authorization: `Bearer ${customerToken}` };
  const cartsRes = await request.get(`${apiURL}/carts`, { headers }).catch(() => null);

  if (!cartsRes || !cartsRes.ok()) return;

  const body = await cartsRes.json().catch(() => []);
  const carts: Array<{ id: string }> = Array.isArray(body) ? body : (body.data ?? []);

  for (const cart of carts) {
    await request.delete(`${apiURL}/carts/${cart.id}`, { headers }).catch(() => {});
  }
}

export async function sweepE2EBrands(
  request: APIRequestContext,
  apiURL: string,
  adminToken: string
): Promise<number> {
  const brandsApi = new BrandsApi(request, apiURL, adminToken);
  const allBrands = await brandsApi.getAll().catch(() => []);
  const orphans = allBrands.filter((brand) => brand.name.startsWith(E2E_PREFIX));

  for (const orphan of orphans) {
    await brandsApi.delete(orphan.id).catch(() => {});
  }

  return orphans.length;
}
