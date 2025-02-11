import { expect, test } from '@playwright/test'

test.describe('Search box', () => {
    test('should be have 7 items', async ({ page }) => {
        await page.goto('http://localhost:3000/en');
  await page.getByRole('textbox', { name: 'Search Any things at 4Souq' }).click();
  await page.getByRole('textbox', { name: 'Search Any things at 4Souq' }).fill('iphone');
  await page.getByRole('textbox', { name: 'Search Any things at 4Souq' }).press('Enter');
  await expect(page.locator('body')).toContainText('(7 items)');
    })


    test('should have not result', async ({ page }) => {
        await page.goto('http://localhost:3000/en');
  await page.getByRole('textbox', { name: 'Search Any things at 4Souq' }).click();
  await page.getByRole('textbox', { name: 'Search Any things at 4Souq' }).fill('hhhhhh');
  await page.getByRole('textbox', { name: 'Search Any things at 4Souq' }).press('Enter');
  await expect(page.locator('body')).toContainText('(0 items)');
    })
})
