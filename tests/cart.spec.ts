import { test, expect } from '../fixtures/base.fixture';

test.describe('Shopping cart', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com/inventory.html');
  });

  test('should add single item to cart and verify in cart page', async ({
    inventoryPage,
    cartPage,
  }) => {
    await inventoryPage.addItemToCartByName('Sauce Labs Backpack');
    await inventoryPage.goToCart();

    await cartPage.expectCartLoaded();
    await cartPage.expectItemInCart('Sauce Labs Backpack');
    expect(await cartPage.getCartItemCount()).toBe(1);
  });

  test('should add multiple items and verify count', async ({
    inventoryPage,
    cartPage,
  }) => {
    await inventoryPage.addItemToCartByName('Sauce Labs Backpack');
    await inventoryPage.addItemToCartByName('Sauce Labs Bike Light');
    await inventoryPage.addItemToCartByName('Sauce Labs Bolt T-Shirt');
    await inventoryPage.goToCart();

    await cartPage.expectCartLoaded();
    expect(await cartPage.getCartItemCount()).toBe(3);
  });

  test('should remove item from cart page', async ({
    inventoryPage,
    cartPage,
  }) => {
    await inventoryPage.addItemToCartByName('Sauce Labs Backpack');
    await inventoryPage.goToCart();

    await cartPage.removeItem('Sauce Labs Backpack');
    await cartPage.expectCartIsEmpty();
  });

  test('should persist cart items on page refresh', async ({
    page,
    inventoryPage,
    cartPage,
  }) => {
    await inventoryPage.addItemToCartByName('Sauce Labs Backpack');
    await page.reload();

    await inventoryPage.goToCart();
    await cartPage.expectItemInCart('Sauce Labs Backpack');
  });
});
