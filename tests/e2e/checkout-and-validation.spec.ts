import { expect, test } from '@fixtures/index';

test.describe('Toolshop Critical E2E & Accessibility Journeys', () => {
  test(
    'seeds a dynamic brand via API and renders it as a live UI filter',
    { tag: ['@smoke', '@e2e'] },
    async ({ homePage, ephemeralBrand }) => {
      await homePage.goto();
      const filterCheckbox = homePage.brandCheckbox(ephemeralBrand.name);

      await expect(filterCheckbox).toBeVisible();
      await homePage.filterByBrand(ephemeralBrand.name);
      await expect(filterCheckbox).toBeChecked();
    }
  );

  test(
    'allows an authenticated customer to browse and add a product to cart',
    { tag: ['@smoke', '@e2e'] },
    async ({ homePage, productPage }) => {
      await homePage.goto();
      await expect(homePage.productCards.first()).toBeVisible();

      await homePage.openFirstProduct();
      await expect(productPage.productTitle).toBeVisible();

      await productPage.addToCart();
      await expect(productPage.toastAlert).toContainText(/added to shopping cart/i);
    }
  );

  test(
    'validates required contact form fields and matches ARIA accessibility structure',
    { tag: ['@e2e'] },
    async ({ contactPage }) => {
      await contactPage.goto();
      await contactPage.submitEmpty();

      await expect(contactPage.contactForm).toMatchAriaSnapshot(`
        - form:
          - text: First name
          - textbox "First name"
          - text: First name is required
          - text: Last name
          - textbox "Last name"
          - text: Last name is required
          - text: Email address
          - textbox "Email address"
          - text: Email is required
          - text: Subject
          - combobox "Subject"
          - text: Subject is required
          - text: Message
          - textbox "Message"
          - text: Message is required
          - button "Send"
      `);
    }
  );
});
