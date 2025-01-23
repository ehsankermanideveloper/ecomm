import {
    After,
    Before,
    Given,
    setDefaultTimeout,
    Then,
    When,
} from '@cucumber/cucumber'
import { Browser, BrowserContext, chromium, Page } from 'playwright'

let browser: Browser
let page2: Page
let context: BrowserContext
setDefaultTimeout(260 * 1000)

Before(async function () {
    browser = await chromium.launch({ headless: false })
    context = await browser.newContext()
    page2 = await context.newPage()
})

Given('User navigates to the product page', async function () {
    await page2.goto(
        'localhost:3000/en/product/b10f9fe0-989b-4c3e-aef9-3314ec3e84b2/Apple-iPhone-13-CH-dual-sim-512GB-And-4GB-Mobile-Phone'
    )
    await page2.goto("https://ecomm-dev-client.liara.run/en");
})

When('User click on add to cart', async function () {
    await page2.waitForLoadState()

    await page2.getByRole('button', { name: 'Add to cart' }).click()
})

Then('User navigate to cart and cart should have 1 item', async function () {
    await page2.waitForLoadState('networkidle')

    await page2.getByRole('button', { name: 'View cart' }).click()
})

After(async function () {
    // Close the browser after each scenario
    // await page2.waitForTimeout(2000)
    // if (browser) {
    //     await browser.close()
    // }
})
