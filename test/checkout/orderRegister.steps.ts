import { Given, When, Then, setDefaultTimeout } from '@cucumber/cucumber'
import { chromium, Browser, Page, BrowserContext } from 'playwright'
import { expect } from '@playwright/test'

let browser: Browser
let context: BrowserContext
let page: Page
setDefaultTimeout(200 * 1000)

const heratLocation = {
    latitude: 34.352865,
    longitude: 62.20402869999999,
}

Given('I open the product page', async () => {
    browser = await chromium.launch({ headless: false })
    context = await browser.newContext({
        geolocation: heratLocation,
        permissions: ['geolocation'],
    })
    page = await context.newPage()
    await page.goto(
        'http://localhost:3000/en/product/b10f9fe0-989b-4c3e-aef9-3314ec3e84b2/Apple-iPhone-13-CH-dual-sim-512GB-And-4GB-Mobile-Phone'
    )
})

When('I add the product to the cart', async () => {
    await page.waitForTimeout(3000)
    await page.getByRole('button', { name: 'Add to cart' }).nth(0).click()
    await page.waitForLoadState()
})

When('I view the cart', async () => {
    await page.waitForTimeout(3000)
    await page.getByRole('button', { name: 'View cart' }).click()
})

When('I continue to checkout', async () => {
    await page.waitForTimeout(3000)
    await page.getByRole('button', { name: 'Continue to Checkout' }).click()
})

When(
    'I log in with {string} and password {string}',
    async (email: string, password: string) => {
        await page.getByPlaceholder('test@gmail.com').fill(email)
        await page.getByRole('button', { name: 'Sign in' }).click()
        await page.waitForTimeout(4000)
        await page.locator("input[name='password']").fill(password)
        await page.getByRole('button', { name: 'Sign in' }).click()
    }
)

When(
    'I add an address with {string}, {string}, and {string}',
    async (name: string, phone: string, additional: string) => {
        await page.getByRole('button', { name: 'Add Address' }).click()
        await page.waitForTimeout(3000)
        await page.getByRole('button', { name: 'Continue' }).click()
        await page.getByPlaceholder('Enter Additional').fill(additional)
        await page.locator("input[name='name']").fill(name)
        await page.locator("input[name='phone']").fill(phone)
        await page.getByRole('button', { name: 'Confirm Address' }).click()
    }
)

When('I select payment and confirm the order', async () => {
    await page
        .locator('div[role="radiogroup"] button[role="radio"]')
        .first()
        .click()
    await page.waitForTimeout(3000)
    await page
        .locator('div[role="radiogroup"] button[role="radio"]')
        .nth(1)
        .click()
    await page.waitForTimeout(3000)
    await page.getByRole('button', { name: 'checkout' }).click()
    await page
        .locator('div[role="radiogroup"] button[role="radio"]')
        .nth(1)
        .click()
    await page.getByRole('button', { name: 'checkout' }).click()
})

Then('I should see a {string} message', async (message: string) => {
    await page.getByText(message).click()
    await expect(page.locator('body')).toContainText(message)
    await browser.close()
})
