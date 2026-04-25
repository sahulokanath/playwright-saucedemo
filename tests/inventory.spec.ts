import { test, expect } from '../fixtures/base.fixture';
import { isSortedAscending, isSortedDescending } from '../utils/helpers';

test.describe('Inventory / Product listing', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com/inventory.html');
  });

  test('should display 6 products on the inventory page', async ({
    inventoryPage,
  }) => {
    await inventoryPage.expectInventoryLoaded();
    expect(await inventoryPage.getProductCount()).toBe(6);
  });

  test('should sort products A to Z (default)', async ({ inventoryPage }) => {
    await inventoryPage.sortProducts('az');
    const names = await inventoryPage.getProductNames();
    expect(isSortedAscending(names)).toBeTruthy();
  });

  test('should sort products Z to A', async ({ inventoryPage }) => {
    await inventoryPage.sortProducts('za');
    const names = await inventoryPage.getProductNames();
    expect(isSortedDescending(names)).toBeTruthy();
  });

  test('should sort products price low to high', async ({ inventoryPage }) => {
    await inventoryPage.sortProducts('lohi');
    const prices = await inventoryPage.getProductPrices();
    expect(isSortedAscending(prices)).toBeTruthy();
  });

  test('should sort products price high to low', async ({ inventoryPage }) => {
    await inventoryPage.sortProducts('hilo');
    const prices = await inventoryPage.getProductPrices();
    expect(isSortedDescending(prices)).toBeTruthy();
  });

  test('should update cart badge when item is added', async ({
    inventoryPage,
  }) => {
    await inventoryPage.expectCartBadgeCount(0);
    await inventoryPage.addItemToCartByName('Sauce Labs Backpack');
    await inventoryPage.expectCartBadgeCount(1);
    await inventoryPage.addItemToCartByName('Sauce Labs Bike Light');
    await inventoryPage.expectCartBadgeCount(2);
  });

  test('should decrease cart badge when item is removed', async ({
    inventoryPage,
  }) => {
    await inventoryPage.addItemToCartByName('Sauce Labs Backpack');
    await inventoryPage.expectCartBadgeCount(1);
    await inventoryPage.removeItemFromCartByName('Sauce Labs Backpack');
    await inventoryPage.expectCartBadgeCount(0);
  });

  test('should take screenshot on inventory page', async ({
    page,
    inventoryPage,
  }) => {
    await inventoryPage.expectInventoryLoaded();
    await expect(page).toHaveScreenshot('inventory-page.png', {
      maxDiffPixels: 100,
    });
  });
});
