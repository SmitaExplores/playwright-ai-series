import { test, expect } from '@playwright/test';

test('remove the backpack from the cart', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('combobox').selectOption('lohi');

  const backpack = page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Backpack' });
  await backpack.getByRole('button', { name: 'Add to cart' }).click();
  await page.locator('.shopping_cart_link').click();

  const row = page.locator('.cart_item').filter({ hasText: 'Sauce Labs Backpack' });
  await row.getByRole('button', { name: 'Remove' }).click();

  await expect(row).toHaveCount(0);
});
