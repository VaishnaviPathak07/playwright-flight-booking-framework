# Flight Booking Automation Framework

## Overview

This project is a Playwright + TypeScript automation framework created using the Page Object Model (POM) design pattern.

The framework automates the BlazeDemo flight booking application and includes:

- Flight Search
- Cheapest Flight Selection
- Passenger Booking
- Confirmation Validation
- Smoke Tests
- Regression Tests

---

## Tech Stack

- Playwright
- TypeScript
- Node.js

---

## Framework Structure

```text
FlightBooking
│
├── config
│   └── env.ts
│
├── pages
│   ├── HomePage.ts
│   ├── FlightsPage.ts
│   ├── PurchasePage.ts
│   └── ConfirmationPage.ts
│
├── Test
│   ├── Smoke
│   │   └── CheapestFlight.spec.ts
│   │
│   └── Regression
│       ├── FlightCount.spec