class CartPage {
  constructor(page) {
    this.page = page;
    this.cartItems = page.locator('[data-test="inventory-item"]');
  }

  getProductLocator(productName) {
    return this.page.locator('[data-test="inventory-item-name"]', { hasText: productName });
  }

  async removeProductByName(productName) {
    const formattedName = productName.toLowerCase().replace(/\s+/g, '-');
    await this.page.locator(`[data-test="remove-${formattedName}"]`).click();
  }
}

module.exports = { CartPage }