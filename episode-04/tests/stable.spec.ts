import { test, expect } from '@playwright/test';
import path from 'path';

test('order is confirmed (stable)', async ({ page }) => {
  await page.goto('file://' + path.resolve('slow-order.html'));
  await page.getByRole('button', { name: 'Place order' }).click();

  await expect(page.getByText('Order confirmed')).toBeVisible();
});
