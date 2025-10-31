import { expect, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  readonly getStarted = this.page.locator('a:has-text("Get started")');

  constructor(page: Page) {
    super(page);
  }

  async goto() {
    await this.page.goto('/');
  }

  async clickGetStarted() {
    await this.getStarted.first().click();
  }

  async assertOnDocs() {
    await expect(this.page).toHaveURL(/docs/);
  }
}
