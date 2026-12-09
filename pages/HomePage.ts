import { Page } from '@playwright/test';

export class HomePage {

  constructor(private page: Page) {}

  async searchFlight(from: string, to: string) {
    await this.page.locator('[name="fromPort"]').selectOption(from);
    await this.page.locator('[name="toPort"]').selectOption(to);
    await this.page.getByRole('button', {
      name: 'Find Flights'
    }).click();
  }
}