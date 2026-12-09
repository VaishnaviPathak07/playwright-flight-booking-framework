import { test, expect } from '@playwright/test';

import { ENV } from '../../config/env';

import { HomePage } from '../../pages/HomePage';
import { FlightsPage } from '../../pages/FlightsPage';
import { PurchasePage } from '../../pages/PurchasePage';
import { ConfirmationPage } from '../../pages/ConfirmationPage';

test('@smoke Book Cheapest Flight', async ({ page }) => {

  // Open Website
  await page.goto(ENV.BASE_URL);

  // Create Page Objects
  const homePage = new HomePage(page);
  const flightsPage = new FlightsPage(page);
  const purchasePage = new PurchasePage(page);
  const confirmationPage = new ConfirmationPage(page);

  // Search Flights
  await homePage.searchFlight(
    ENV.FROM_CITY,
    ENV.TO_CITY
  );

  // Verify Flights Available
  const count = await flightsPage.getFlightCount();

  expect(count).toBeGreaterThan(0);

  // Select Cheapest Flight
  await flightsPage.chooseLowestPriceFlight();

  // Fill Passenger Details
  await purchasePage.fillPassengerDetails({
    name: 'John',
    address: '1403 American Beauty Ln',
    city: 'Columbus',
    state: 'OH',
    zipCode: '43240',
    cardType: 'American Express',
    cardNumber: '6789067345231267',
    expiryMonth: '10',
    expiryYear: '2024',
    nameOnCard: 'John Canedy'
  });

  // Purchase Flight
  await purchasePage.purchaseFlight();

  // Verify Confirmation
  await confirmationPage.verifyBookingSuccess();

});