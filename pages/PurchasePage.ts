import { Page } from '@playwright/test';

export class PurchasePage {

  constructor(private page: Page) {}

  async fillPassengerDetails(data: any) {

    await this.page.fill('#inputName', data.name);

    await this.page.fill('#address', data.address);

    await this.page.fill('#city', data.city);

    await this.page.fill('#state', data.state);

    await this.page.fill('#zipCode', data.zipCode);

    await this.page.selectOption(
      '#cardType',
      { label: data.cardType }
    );

    await this.page.fill(
      '#creditCardNumber',
      data.cardNumber
    );

    await this.page.fill(
      '#creditCardMonth',
      data.expiryMonth
    );

    await this.page.fill(
      '#creditCardYear',
      data.expiryYear
    );

    await this.page.fill(
      '#nameOnCard',
      data.nameOnCard
    );
  }

  async purchaseFlight() {

    await this.page
      .getByRole('button', {
        name: 'Purchase Flight'
      })
      .click();
  }

}