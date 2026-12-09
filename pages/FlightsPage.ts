import { Page } from '@playwright/test';

export class FlightsPage {

  constructor(private page: Page) {}

  async getFlightCount() {
    const rows = this.page.locator('tbody tr');
    return await rows.count();
  }

  async chooseLowestPriceFlight() {

    const rows = this.page.locator('tbody tr');

    const prices = await rows
      .locator('td:nth-child(6)')
      .allTextContents();

    const numericPrices = prices.map(price =>
      Number(price.replace('$', ''))
    );

    const lowestPrice = Math.min(...numericPrices);

    const lowestIndex =
      numericPrices.indexOf(lowestPrice);

    await rows
      .nth(lowestIndex)
      .locator('input[type="submit"]')
      .click();
  }

}