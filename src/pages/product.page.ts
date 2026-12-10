import { Locator, Page } from '@playwright/test';

export class ProductPage {
  readonly productTitle: Locator;
  readonly addToCartButton: Locator;
  readonly cartNavLink: Locator;
  readonly toastAlert: Locator;

  constructor(private readonly page: Page) {
    this.page = page;
    this.productTitle = page.getByRole('heading', { level: 1 });
    this.addToCartButton = page.getByRole('button', { name: 'Add to cart' });
    this.cartNavLink = page.getByRole('link', { name: 'cart' });
    this.toastAlert = page.getByRole('alert');
  }

  async addToCart(): Promise<void> {
    await this.addToCartButton.click();
  }

  async goToCart(): Promise<void> {
    await this.cartNavLink.click();
  }
}
