import { Page } from '@playwright/test';

/**
 * Wait for network to be idle (useful after navigation)
 */
export async function waitForNetworkIdle(page: Page, timeout = 3000) {
  await page.waitForLoadState('networkidle', { timeout });
}

/**
 * Sort an array and verify it matches expected order
 */
export function isSortedAscending(arr: (string | number)[]): boolean {
  return arr.every(
    (val, i) => i === 0 || val >= arr[i - 1]
  );
}

export function isSortedDescending(arr: (string | number)[]): boolean {
  return arr.every(
    (val, i) => i === 0 || val <= arr[i - 1]
  );
}

/**
 * Generate a random integer between min and max (inclusive)
 */
export function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Intercept and mock an API response
 */
export async function mockApiResponse(
  page: Page,
  urlPattern: string | RegExp,
  responseBody: object,
  status = 200
) {
  await page.route(urlPattern, (route) => {
    route.fulfill({
      status,
      contentType: 'application/json',
      body: JSON.stringify(responseBody),
    });
  });
}

/**
 * Capture console errors during a test
 */
export function captureConsoleErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      errors.push(msg.text());
    }
  });
  return errors;
}
