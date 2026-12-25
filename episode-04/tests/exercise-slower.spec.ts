import { test, expect } from '@playwright/test';
import path from 'path';

test('order is confirmed (slower server)', async ({ page }) => {
  await page.goto('file://' + path.resolve('slower-order.html'));
  await page.getByRole('button', { name: 'Place order' }).click();

  await expect(page.getByText('Order confirmed')).toBeVisible({ timeout: 10000 });
});
