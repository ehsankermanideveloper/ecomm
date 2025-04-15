import {
    Given,
    When,
    Then,
    After,
    Before,
    setDefaultTimeout,
} from '@cucumber/cucumber'
import { chromium, Page, Browser, BrowserContext } from 'playwright'
import { strict as assert } from 'assert'

let browser: Browser
let page: Page
let context: BrowserContext
// Increase default timeout if necessary
setDefaultTimeout(160 * 1000)

Before(async function () {
    // Launch a browser at the start of each scenario
    browser = await chromium.launch({ headless: false })
    context = await browser.newContext()
    page = await context.newPage()
})

Given('User navigates to the application', async function () {
    await page.goto('https://ecomm-dev-client.liara.run/en')
})

Given('User click on the login link', async function () {
    await page.getByRole('button', { name: 'Sign in' }).click()
})

Given('User enter the username as {string}', async function (username: string) {
    await page.waitForLoadState('networkidle')
    await page.locator("input[name='emailOrPhoneNumber']").click()
    await page.locator("input[name='emailOrPhoneNumber']").fill(username)
    await page.getByRole('button', { name: 'Sign in' }).click()
})

Given('User click on Sign in with password', async function () {
    await page.locator('span:has-text("Sign in with Password")').click()
})

Given('User enter the password as {string}', async function (password: string) {
    await page.waitForLoadState('networkidle')
    // Example: locating the password input by its name attribute
    await page.locator("input[name='password']").click()
    await page.locator("input[name='password']").fill(password)
})

When('User click on the login button', async function () {
    await page.getByRole('button', { name: 'Sign in' }).click()
})

Then('Login should be success', async function () {
    await page.waitForLoadState('networkidle')
    await page.waitForTimeout(5000)
    const welcomeText = await page.locator('body').innerText()
    assert(
        welcomeText?.includes('Ali Ahmadi'),
        'Welcome message not found or incorrect'
    )
})

// Depending on how you want to phrase it, you could use "But" or "Then" for "Login should fail".
// In Cucumber, "But" is treated similarly to "Then," so we can define the step as a When/Then.
When('Login should fail', async function () {
    await page.waitForLoadState('networkidle')
    await page.waitForTimeout(2000)

    const errorMessage = await page
        .locator('span:has-text("User Not Found")')
        .innerText()
    assert(
        errorMessage?.includes('User Not Found'),
        'Faild login not supported!'
    )
})

After(async function () {
    // Close the browser after each scenario
    await page.waitForTimeout(2000)
    if (browser) {
        await browser.close()
    }
})
