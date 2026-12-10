import { Locator, Page } from '@playwright/test';

export class ContactPage {
  readonly contactForm: Locator;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly emailInput: Locator;
  readonly subjectSelect: Locator;
  readonly messageTextarea: Locator;
  readonly submitButton: Locator;

  constructor(private readonly page: Page) {
    this.page = page;
    this.contactForm = page.locator('form');
    this.firstNameInput = page.getByLabel('First name');
    this.lastNameInput = page.getByLabel('Last name');
    this.emailInput = page.getByLabel('Email address');
    this.subjectSelect = page.getByLabel('Subject');
    this.messageTextarea = page.getByLabel('Message');
    this.submitButton = page.getByRole('button', { name: 'Send' });
  }

  async goto(): Promise<void> {
    await this.page.goto('/contact');
  }

  async submitEmpty(): Promise<void> {
    await this.submitButton.click();
  }
}
