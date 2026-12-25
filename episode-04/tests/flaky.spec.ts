import { test, expect } from '@playwright/test';
import path from 'path';

test('order is confirmed (flaky)', async ({ page }) => {
  await page.goto('file://' + path.resolve('slow-order.html'));
  await page.getByRole('button', { name: 'Place order' }).click();

  await page.waitForTimeout(2000);
  expect(await page.getByText('Order confirmed').isVisible()).toBe(true);
});
