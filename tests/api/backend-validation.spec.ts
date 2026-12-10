import { expect, test } from '@fixtures/index';

test.describe('Toolshop /brands API Contract & Negative Validation', () => {
  test(
    'rejects brand creation with missing required fields (422)',
    { tag: ['@smoke', '@api'] },
    async ({ adminBrandsApi }) => {
      const response = await adminBrandsApi.create({ name: '', slug: '' });
      expect(response.status()).toBe(422);
    }
  );

  test(
    'rejects duplicate brand slug creation (422 / 409)',
    { tag: ['@api'] },
    async ({ adminBrandsApi, ephemeralBrand }) => {
      const duplicateRes = await adminBrandsApi.create({
        name: ephemeralBrand.name,
        slug: ephemeralBrand.slug,
      });

      expect([409, 422]).toContain(duplicateRes.status());
    }
  );

  test(
    'returns 404 when deleting a non-existent brand ID',
    { tag: ['@api'] },
    async ({ adminBrandsApi }) => {
      const response = await adminBrandsApi.delete('01J00000000000000000000000');
      expect(response.status()).toBe(404);
    }
  );
});
