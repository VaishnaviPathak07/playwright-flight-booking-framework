import { Page, expect } from '@playwright/test';

export class ConfirmationPage {

  constructor(private page: Page) {}

  async verifyBookingSuccess() {

    await expect(
      this.page.locator('h1')
    ).toContainText(
      'Thank you for your purchase today!'
    );
  }

  async getConfirmationMessage() {

    return await this.page
      .locator('h1')
      .textContent();
  }

}