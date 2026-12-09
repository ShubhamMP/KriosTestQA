const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { CartPage } = require('../pages/CartPage');

test.describe('Sauce Demo E2E Cart Flow', () => {
  test('should login, add two products, verify cart, and remove one product', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    const product1 = 'Sauce Labs Backpack';
    const product2 = 'Sauce Labs Bike Light';

        await loginPage.goto();
    await expect(loginPage.loginLogo).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL(/.*inventory.html/);
    await expect(inventoryPage.pageTitle).toHaveText('Products');
    await inventoryPage.addProductToCartByName(product1);
    await inventoryPage.addProductToCartByName(product2);
    await expect(inventoryPage.cartBadge).toHaveText('2');
    await inventoryPage.openCart();
    await expect(page).toHaveURL(/.*cart.html/);
    await expect(cartPage.getProductLocator(product1)).toBeVisible();
    await expect(cartPage.getProductLocator(product2)).toBeVisible();

    await cartPage.removeProductByName(product1);
    await expect(cartPage.cartItems).toHaveCount(1);
    await expect(cartPage.getProductLocator(product2)).toBeVisible();
    await expect(cartPage.getProductLocator(product1)).toBeHidden();
  });
});
