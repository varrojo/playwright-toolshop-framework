import { test as base } from '@playwright/test';
import { ContactPage } from '@pages/contact.page';
import { HomePage } from '@pages/home.page';
import { ProductPage } from '@pages/product.page';

export interface WebFixtures {
  homePage: HomePage;
  productPage: ProductPage;
  contactPage: ContactPage;
}

export const test = base.extend<WebFixtures>({
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  productPage: async ({ page }, use) => {
    await use(new ProductPage(page));
  },
  contactPage: async ({ page }, use) => {
    await use(new ContactPage(page));
  },
});
