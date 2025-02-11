import {
    test,
    expect,
    Page,
    BrowserContext,
    Browser,
    chromium,
} from '@playwright/test'

test.describe('Order Register', () => {
    let browser: Browser
    let page: Page
    let context: BrowserContext
    
    const heratLocation = {
        latitude: 34.352865,
        longitude: 62.20402869999999,
    }
    test.beforeEach(async () => {
        browser = await chromium.launch({ headless: false })
        context = await browser.newContext({
            geolocation: heratLocation,
            permissions: ['geolocation'],
        })
        page = await context.newPage()
    })

    test('register order', async ({}) => {
        await page.goto(
            'https://ecomm-dev-client.liara.run/en/product/b10f9fe0-989b-4c3e-aef9-3314ec3e84b2/Apple-iPhone-13-CH-dual-sim-512GB-And-4GB-Mobile-Phone'
        )
        await page.waitForTimeout(3000)
        await page.getByRole('button', { name: 'Add to cart' }).nth(0).click()
        await page.waitForLoadState()

        await page.waitForTimeout(3000)
        await page.getByRole('button', { name: 'View cart' }).click()
        
        await page.waitForTimeout(3000)

        await page.getByRole('button', { name: 'Continue to Checkout' }).click()
        await page.getByPlaceholder('test@gmail.com').click()
        await page.getByPlaceholder('test@gmail.com').fill('989153344782')
        await page.getByRole('button', { name: 'Sign in' }).click()

        await page.waitForTimeout(4000)

        await page.locator("input[name='password']").click()
        await page.locator("input[name='password']").fill('1qaz!QAZ')
        await page.getByRole('button', { name: 'Sign in' }).click()

        await page.waitForLoadState('load')
        await page.waitForLoadState('domcontentloaded')
        await page.waitForLoadState('networkidle')

        await page.getByRole('button', { name: 'Add Address' }).click()

        await page.waitForTimeout(3000)

        await page.getByRole('button', { name: 'Continue' }).click()

        await page.waitForLoadState('load')
        await page.waitForLoadState('domcontentloaded')
        await page.waitForLoadState('networkidle')

        await page.getByPlaceholder('Enter Additional').fill('sdfsdfsdf')

        await page.waitForLoadState('load')
        await page.waitForLoadState('domcontentloaded')
        await page.waitForLoadState('networkidle')

        await page.locator("input[name='name']").fill('test')
        await page.locator("input[name='phone']").fill('09153344782')

        await page.getByRole('button', { name: 'Confirm Address' }).click()

        await page.waitForLoadState('load')
        await page.waitForLoadState('domcontentloaded')
        await page.waitForLoadState('networkidle')

        await page
            .locator('div[role="radiogroup"] button[role="radio"]')
            .first()
            .click()

        await page.waitForLoadState('load')
        await page.waitForLoadState('domcontentloaded')
        await page.waitForLoadState('networkidle')

        await page
            .locator('div[role="radiogroup"] button[role="radio"]')
            .nth(1)
            .click()

        await page.waitForLoadState('load')
        await page.waitForLoadState('domcontentloaded')
        await page.waitForLoadState('networkidle')

        await page.getByRole('button', { name: 'checkout' }).click()

        await page.waitForTimeout(3000)

        await page
            .locator('div[role="radiogroup"] button[role="radio"]')
            .nth(1)
            .click()

        await page.getByRole('button', { name: 'checkout' }).click()

        await page.waitForLoadState('load')
        await page.waitForLoadState('domcontentloaded')
        await page.waitForLoadState('networkidle')

        await page.getByText('Successful').click()
        await expect(page.locator('body')).toContainText('Successful')

        await page.waitForTimeout(3000)
    })
})
