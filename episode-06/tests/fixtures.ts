import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/login-page';
import { ShopPage } from '../pages/shop-page';

// Any test that asks for "shop" starts already logged in.
export const test = base.extend<{ shop: ShopPage }>({
  shop: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.open();
    await loginPage.login('standard_user');
    await use(new ShopPage(page));
  },
});

export { expect };
