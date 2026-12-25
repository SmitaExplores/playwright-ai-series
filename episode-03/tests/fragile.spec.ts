import { test, expect } from '@playwright/test';

test('add the backpack (fragile)', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  // Uncomment to sort by price and watch this test break:
  // await page.getByRole('combobox').selectOption('lohi');

  await page.locator('.btn_inventory').first().click();
  await page.locator('.shopping_cart_link').click();

  await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();
});
