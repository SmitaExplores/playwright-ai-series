import { test, expect } from '@playwright/test';

// Six bugs planted in SauceDemo's problem_user. Each test describes CORRECT behaviour,
// so for this user all six should fail. Use it to score what the agents find.
test.beforeEach(async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await page.getByPlaceholder('Username').fill(process.env.SHOP_USER ?? 'problem_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();
});

test('1 every product has its own picture', async ({ page }) => {
  const images = page.locator('.inventory_item_img img');
  await expect(images).toHaveCount(6);
  const sources = await images.evaluateAll(list => list.map(i => i.getAttribute('src')));
  expect(new Set(sources).size).toBe(6);
});

test('2 sorting changes the order', async ({ page }) => {
  await page.getByRole('combobox').selectOption('za');
  await expect(page.locator('.inventory_item_name').first()).toHaveText('Test.allTheThings() T-Shirt (Red)');
});

test('3 every product can be added to the cart', async ({ page }) => {
  for (const id of ['backpack', 'bike-light', 'bolt-t-shirt', 'fleece-jacket', 'onesie'])
    await page.locator(`[data-test="add-to-cart-sauce-labs-${id}"]`).click();
  await expect(page.locator('.shopping_cart_badge')).toHaveText('5');
});

test('4 a product can be removed', async ({ page }) => {
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('[data-test="remove-sauce-labs-backpack"]').click();
  await expect(page.locator('.shopping_cart_badge')).toHaveCount(0);
});

test('5 clicking a product opens that product', async ({ page }) => {
  await page.getByText('Sauce Labs Backpack', { exact: true }).click();
  await expect(page.locator('.inventory_details_name')).toHaveText('Sauce Labs Backpack');
});

test('6 the last name can be typed at checkout', async ({ page }) => {
  await page.locator('.shopping_cart_link').click();
  await page.getByRole('button', { name: 'Checkout' }).click();
  await page.getByPlaceholder('Last Name').fill('Rao');
  await expect(page.getByPlaceholder('Last Name')).toHaveValue('Rao');
});
