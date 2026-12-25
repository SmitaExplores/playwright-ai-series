import { type Page } from '@playwright/test';

export class CheckoutPage {
  constructor(private page: Page) {}

  async buyAs(firstName: string, lastName: string, postcode: string) {
    await this.page.getByRole('button', { name: 'Checkout' }).click();
    await this.page.getByPlaceholder('First Name').fill(firstName);
    await this.page.getByPlaceholder('Last Name').fill(lastName);
    await this.page.getByPlaceholder('Zip/Postal Code').fill(postcode);
    await this.page.getByRole('button', { name: 'Continue' }).click();
    await this.page.getByRole('button', { name: 'Finish' }).click();
  }
}
