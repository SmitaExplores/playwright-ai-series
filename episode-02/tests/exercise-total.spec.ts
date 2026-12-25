import { test, expect } from '@playwright/test';

test('backpack order shows the right total', async ({ page }) => {
  // Log in
  await page.goto('https://www.saucedemo.com');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  // Add the backpack to the cart
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('.shopping_cart_link').click();

  // Check that the right item is in the cart
  await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();

  // Check out
  await page.getByRole('button', { name: 'Checkout' }).click();
  await page.getByPlaceholder('First Name').fill('Asha');
  await page.getByPlaceholder('Last Name').fill('Rao');
  await page.getByPlaceholder('Zip/Postal Code').fill('560001');
  await page.getByRole('button', { name: 'Continue' }).click();

  // Exercise: check the price before finishing
  await expect(page.getByText('Total: $32.39')).toBeVisible();
  await page.getByRole('button', { name: 'Finish' }).click();

  // Check that the order is complete
  await expect(page.getByText('Thank you for your order!')).toBeVisible();
});
