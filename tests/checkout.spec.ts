import { test, expect } from '../fixtures/base.fixture';
import { CheckoutData } from '../test-data/users';

test.describe('Checkout flow (E2E)', () => {
  test.beforeEach(async ({ page, inventoryPage }) => {
    await page.goto('https://www.saucedemo.com/inventory.html');
    // Add item before each checkout test
    await inventoryPage.addItemToCartByName('Sauce Labs Backpack');
    await inventoryPage.goToCart();
  });

  test('should complete full checkout successfully', async ({
    cartPage,
    checkoutPage,
  }) => {
    await cartPage.proceedToCheckout();

    await checkoutPage.fillDetails(
      CheckoutData.valid.firstName,
      CheckoutData.valid.lastName,
      CheckoutData.valid.postalCode
    );

    await checkoutPage.expectOrderSummaryVisible();
    await checkoutPage.finishCheckout();
    await checkoutPage.expectOrderConfirmed();
  });

  test('should show error when first name is missing', async ({
    cartPage,
    checkoutPage,
  }) => {
    await cartPage.proceedToCheckout();
    await checkoutPage.fillDetails('', 'Sahu', '560037');
    await checkoutPage.expectErrorMessage('First Name is required');
  });

  test('should show error when last name is missing', async ({
    cartPage,
    checkoutPage,
  }) => {
    await cartPage.proceedToCheckout();
    await checkoutPage.fillDetails('Lokanath', '', '560037');
    await checkoutPage.expectErrorMessage('Last Name is required');
  });

  test('should show error when postal code is missing', async ({
    cartPage,
    checkoutPage,
  }) => {
    await cartPage.proceedToCheckout();
    await checkoutPage.fillDetails('Lokanath', 'Sahu', '');
    await checkoutPage.expectErrorMessage('Postal Code is required');
  });

  test('should display correct total including tax', async ({
    cartPage,
    checkoutPage,
  }) => {
    await cartPage.proceedToCheckout();
    await checkoutPage.fillDetails(
      CheckoutData.valid.firstName,
      CheckoutData.valid.lastName,
      CheckoutData.valid.postalCode
    );

    const total = await checkoutPage.getTotalPrice();
    expect(total).toBeGreaterThan(0);
  });
});
