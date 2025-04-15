'use strict'
Object.defineProperty(exports, '__esModule', { value: true })
const cucumber_1 = require('@cucumber/cucumber')
const playwright_1 = require('playwright')
const assert_1 = require('assert')
let browser
let page
let context
// Increase default timeout if necessary
;(0, cucumber_1.setDefaultTimeout)(60 * 1000)
;(0, cucumber_1.Before)(async function () {
    // Launch a browser at the start of each scenario
    browser = await playwright_1.chromium.launch({ headless: false })
    context = await browser.newContext()
    page = await context.newPage()
})
;(0, cucumber_1.Given)('User navigates to the application', async function () {
    await page.goto('https://ecomm-dev-client.liara.run/en')
})
;(0, cucumber_1.Given)('User click on the login link', async function () {
    await page.getByRole('button', { name: 'Sign in' }).click()
})
;(0, cucumber_1.Given)(
    'User enter the username as {string}',
    async function (username) {
        await page.waitForLoadState('networkidle')
        await page.locator("input[name='emailOrPhoneNumber']").click()
        await page.locator("input[name='emailOrPhoneNumber']").fill(username)
        await page.getByRole('button', { name: 'Sign in' }).click()
    }
)
;(0, cucumber_1.Given)(
    'User click on Sign in with password',
    async function () {
        await page.locator('span:has-text("Sign in with Password")').click()
    }
)
;(0, cucumber_1.Given)(
    'User enter the password as {string}',
    async function (password) {
        await page.waitForLoadState('networkidle')
        // Example: locating the password input by its name attribute
        await page.locator("input[name='password']").click()
        await page.locator("input[name='password']").fill(password)
    }
)
;(0, cucumber_1.When)('User click on the login button', async function () {
    await page.getByRole('button', { name: 'Sign in' }).click()
})
;(0, cucumber_1.Then)('Login should be success', async function () {
    await page.waitForLoadState('networkidle')
    await page.waitForTimeout(5000)
    const welcomeText = await page.locator('body').innerText()
    ;(0, assert_1.strict)(
        welcomeText?.includes('Ali Ahmadi'),
        'Welcome message not found or incorrect'
    )
})
// Depending on how you want to phrase it, you could use "But" or "Then" for "Login should fail".
// In Cucumber, "But" is treated similarly to "Then," so we can define the step as a When/Then.
;(0, cucumber_1.When)('Login should fail', async function () {
    await page.waitForLoadState('networkidle')
    await page.waitForTimeout(2000)
    const errorMessage = await page
        .locator('span:has-text("User Not Found")')
        .innerText()
    ;(0, assert_1.strict)(
        errorMessage?.includes('User Not Found'),
        'Faild login not supported!'
    )
})
;(0, cucumber_1.After)(async function () {
    // Close the browser after each scenario
    await page.waitForTimeout(2000)
    if (browser) {
        await browser.close()
    }
})
