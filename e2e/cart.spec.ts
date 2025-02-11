import { expect, test } from '@playwright/test'

test.describe('Cart Actions', () => {
    test('change quantity and check subtotal', async ({ page }) => {
        await page.goto('http://localhost:3000/en')
        await page
            .getByRole('link', { name: 'Now $120 Apple Iphone 13 pro' })
            .first()
            .click()
        await page.getByTestId('addToCart').nth(1).click()
        await page.getByRole('button', { name: 'View cart' }).click()
        await page.waitForTimeout(3000)
        await page.getByTestId('add').click()

        await page.waitForTimeout(3000)
        await page.getByTestId('add').click()

        await page.waitForTimeout(3000)
        await page.getByTestId('minus').click()
        await page.waitForTimeout(3000)

        const productPriceText = await page
            .getByTestId('productPrice')
            .nth(0)
            .textContent()
        const subtotalPriceText = await page
            .getByTestId('subtotal')
            .nth(0)
            .textContent()
        const qtyText = await page.getByTestId('qty').nth(0).textContent()

        console.log({ productPriceText, subtotalPriceText })

        const productPrice = Number(productPriceText?.trim())
        const subtotalPrice = Number(subtotalPriceText?.trim())
        const qty = Number(qtyText?.trim())

        expect(productPrice * qty).toEqual(subtotalPrice)
    })
})
