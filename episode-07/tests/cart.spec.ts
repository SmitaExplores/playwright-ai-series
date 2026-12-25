import { test, expect } from './fixtures';

test('backpack appears in the cart', async ({ shop, page }) => {
  await shop.addToCart('Sauce Labs Backpack');
  await shop.openCart();

  await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();
});

test('two products appear in the cart', async ({ shop, page }) => {
  await shop.addToCart('Sauce Labs Backpack');
  await shop.addToCart('Sauce Labs Onesie');
  await shop.openCart();

  await expect(page.locator('.cart_item')).toHaveCount(2);
});
