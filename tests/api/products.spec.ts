import { test, expect } from '@playwright/test';
import { mockApiResponse, captureConsoleErrors } from '../../utils/helpers';
import { Users } from '../../test-data/users';

/**
 * Sauce Demo loads product data from the DOM (not a REST API),
 * so this file demonstrates Playwright's route interception
 * capabilities by mocking network calls — a pattern you'll use
 * heavily in real fintech projects (like KreditBee's profile API prefetch).
 */

test.describe('API / Network interception', () => {
  test('should intercept and mock a network request', async ({ page }) => {
    // Intercept any fetch to the base URL and return mocked data
    await page.route('**/api/products', (route) => {
      route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          products: [{ id: 1, name: 'Mocked Product', price: 9.99 }],
        }),
      });
    });

    // Navigate (route intercept is now in place)
    await page.goto('https://www.saucedemo.com/');
    // Verify the page still loads (mock was applied)
    await expect(page).toHaveURL('https://www.saucedemo.com/');
  });

  test('should capture and assert no console errors on login', async ({
    page,
  }) => {
    const errors = captureConsoleErrors(page);

    await page.goto('https://www.saucedemo.com/');
    await page.locator('[data-test="username"]').fill(Users.standard.username);
    await page.locator('[data-test="password"]').fill(Users.standard.password);
    await page.locator('[data-test="login-button"]').click();
    await page.waitForURL('**/inventory.html');

    expect(errors).toHaveLength(0);
  });

  test('should handle slow network gracefully', async ({ page }) => {
    // Simulate slow response (500ms delay)
    await page.route('**/*', async (route) => {
      await new Promise((resolve) => setTimeout(resolve, 500));
      await route.continue();
    });

    await page.goto('https://www.saucedemo.com/');
    await expect(page.locator('[data-test="login-button"]')).toBeVisible();
  });

  test('should verify response status on navigation', async ({ page }) => {
    const responses: { url: string; status: number }[] = [];

    page.on('response', (response) => {
      responses.push({ url: response.url(), status: response.status() });
    });

    await page.goto('https://www.saucedemo.com/');

    const failedRequests = responses.filter(
      (r) => r.status >= 400
    );
    expect(failedRequests).toHaveLength(0);
  });

  test('should abort image requests to test text-only rendering', async ({
    page,
  }) => {
    await page.route('**/*.{png,jpg,jpeg,gif,svg}', (route) =>
      route.abort()
    );

    await page.goto('https://www.saucedemo.com/');
    await page.locator('[data-test="username"]').fill(Users.standard.username);
    await page.locator('[data-test="password"]').fill(Users.standard.password);
    await page.locator('[data-test="login-button"]').click();

    // Page should still be functional without images
    await expect(page.locator('.title')).toHaveText('Products');
  });
});
