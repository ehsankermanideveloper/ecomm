import { test, expect } from '@playwright/test'

test('register order', async ({ page }) => {
    await page.goto(
        'localhost:3000/en/product/b10f9fe0-989b-4c3e-aef9-3314ec3e84b2/Apple-iPhone-13-CH-dual-sim-512GB-And-4GB-Mobile-Phone'
    )
    await page.waitForLoadState()
    await page.getByRole('button', { name: 'Add to cart' }).nth(1).click()
    await page.waitForLoadState()
    await page.getByRole('button', { name: 'View cart' }).click()
    await page.getByRole('button', { name: 'Continue to Checkout' }).click()
    await page.getByPlaceholder('test@gmail.com').click()
    await page.getByPlaceholder('test@gmail.com').fill('989915783567')
    await page.getByRole('button', { name: 'Sign in' }).click()
    await page.waitForTimeout(9000)

    await page.locator("input[name='password']").click()
    await page.locator("input[name='password']").fill('1qaz!QAZ')
    await page.getByRole('button', { name: 'Sign in' }).click()
    await page.waitForLoadState()
    await page.getByRole('button', { name: 'Continue to Checkout' }).click()
    await page.getByText('E-Comme Fastest Delivery').click()
    await page.waitForLoadState()

    await page
        .locator('div')
        .filter({ hasText: /^Address$/ })
        .getByRole('link')
        .click()
    await page.getByRole('button', { name: 'Continue to Checkout' }).click()
    await page.waitForLoadState()

    await page.getByText('E-Comme Fastest Delivery').click()
    await page.getByRole('button', { name: 'Add Address' }).click()
    await page
        .getByPlaceholder('Search Any things at E-Comme online Store ')
        .click()
    await page.getByRole('button', { name: 'Continue' }).click()
    await page.getByPlaceholder('Enter Additional').fill('sdfsdfsdf')
    await page.waitForLoadState()
    await page.getByRole('checkbox').click()
    await page.getByRole('button', { name: 'Confirm Address' }).click()
    await page
        .locator('div')
        .filter({
            hasText: /^E-Comme Fastest DeliveryStart Shipping Tomorrow$/,
        })
        .nth(2)
        .click()
    await page.getByRole('radiogroup').press('F12')
    await page
        .locator('div')
        .filter({ hasText: /^Wednesday$/ })
        .getByRole('radio')
        .click()
    await page.getByRole('button', { name: 'Continue to Checkout' }).click()
    await page.getByRole('radio').nth(1).click()
    await page.getByRole('button', { name: 'Continue to Checkout' }).click()
    await page.getByRole('button', { name: 'Continue to Checkout' }).click()
    await page.getByText('Successful').click()
    await expect(page.locator('body')).toContainText('Successful')
})
