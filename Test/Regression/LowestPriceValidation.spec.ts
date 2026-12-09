import { test, expect } from '@playwright/test';

import { HomePage } from '../../pages/HomePage';

test('@regression Verify Lowest Price Exists', async ({ page }) => {

  await page.goto('https://blazedemo.com');

  const homePage = new HomePage(page);

  await homePage.searchFlight(
    'Boston',
    'London'
  );

  const rows = page.locator('tbody tr');

  const prices = await rows
    .locator('td:nth-child(6)')
    .allTextContents();

  console.log('Prices:', prices);

  const numericPrices = prices.map(price =>
    parseFloat(
      price.replace(/[^0-9.]/g, '')
    )
  );

  console.log('Numeric Prices:', numericPrices);

  const lowestPrice = Math.min(...numericPrices);

  console.log('Lowest Price:', lowestPrice);

  expect(lowestPrice).toBeGreaterThan(0);

});