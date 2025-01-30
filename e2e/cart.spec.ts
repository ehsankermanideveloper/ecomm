import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('http://localhost:3000/en/product/bcb4d31e-e4e5-47d3-861e-4cd1440ddcd4/Apple-Iphone-13-pro-single-sim-128GB-And-16GB-Mobile-Phone');
  await page.getByLabel('Add to cart').nth(1).click();
  await page.getByTestId('', { exact: true }).locator('span').filter({ hasText: '$120' }).click();
  await page.locator('div').filter({ hasText: /^Quantity1$/ }).getByRole('button').nth(2).click();
  await page.getByText('$240').click();
  await expect(page.getByLabel('', { exact: true })).toContainText('$240');
  await page.locator('div').filter({ hasText: /^2$/ }).getByRole('button').first().click();
  await page.getByRole('button', { name: 'Close' }).click();
});