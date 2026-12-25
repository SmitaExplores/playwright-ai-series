import { test, expect } from './fixtures';
import { CheckoutPage } from '../pages/checkout-page';

test('user can buy a backpack', async ({ shop, page }) => {
  await shop.addToCart('Sauce Labs Backpack');
  await shop.openCart();
  await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();

  await new CheckoutPage(page).buyAs('Asha', 'Rao', '560001');
  await expect(page.getByText('Thank you for your order!')).toBeVisible();
});
