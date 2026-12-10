import { Locator, Page } from '@playwright/test';

export class HomePage {
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly productCards: Locator;
  readonly brandFiltersRegion: Locator;

  constructor(private readonly page: Page) {
    this.page = page;
    this.searchInput = page.getByPlaceholder('Search');
    this.searchButton = page.getByRole('button', { name: 'Search' });
    this.productCards = page.locator('a.card');
    this.brandFiltersRegion = page.locator('#filters');
  }

  async goto(): Promise<void> {
    await this.page.goto('/');
  }

  async searchFor(term: string): Promise<void> {
    await this.searchInput.fill(term);
    await this.searchButton.click();
  }

  brandCheckbox(brandName: string): Locator {
    return this.brandFiltersRegion.getByLabel(brandName, { exact: true });
  }

  async filterByBrand(brandName: string): Promise<void> {
    await this.brandCheckbox(brandName).check();
  }

  async openFirstProduct(): Promise<void> {
    await this.productCards.first().click();
  }
}
