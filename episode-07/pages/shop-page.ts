import { type Page } from '@playwright/test';

export class ShopPage {
  constructor(private page: Page) {}

  async addToCart(product: string) {
    const item = this.page.locator('.inventory_item').filter({ hasText: product });
    await item.getByRole('button', { name: 'Add to cart' }).click();
  }

  async openCart() {
    await this.page.locator('.shopping_cart_link').click();
  }
}
