import { test, expect } from '@playwright/test';

import { HomePage } from '../../pages/HomePage';
import { FlightsPage } from '../../pages/FlightsPage';

test('@regression Verify Flight Count', async ({ page }) => {

  await page.goto('https://blazedemo.com');

  const homePage = new HomePage(page);
  const flightsPage = new FlightsPage(page);

  await homePage.searchFlight(
    'Boston',
    'London'
  );

  const count = await flightsPage.getFlightCount();

  expect(count).toBeGreaterThan(0);
});