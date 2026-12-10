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
      await expect(contactPage.contactForm).toContainText(/please fill out this form/i);
      await contactPage.submitEmpty();

      await expect(contactPage.contactForm).toMatchAriaSnapshot(`
        - text: /Hello .+, please fill out this form to submit your message\\. Subject/
        - combobox "Subject":
          - option "Customer service"
          - option "Webmaster"
          - option "Return"
          - option "Payments"
          - option "Warranty"
          - option "Status of my order"
        - alert: Subject is required
        - text: Message *
        - textbox "Message *"
        - alert: Message is required
        - text: Attachment
        - button "Attachment"
        - text: Only files with the
        - strong: txt
        - text: extension are allowed, and files must be 0kb.
        - button "Send"
      `);
    }
  );
});
