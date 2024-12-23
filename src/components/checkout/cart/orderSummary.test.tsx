import React from 'react'
import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'
import { Provider } from 'react-redux'
import configureStore from 'redux-mock-store'
import { selectCart } from '../../../redux/cart/cartSlice'
import OrderSummary from './OrderSummary'
import { NextIntlClientProvider } from 'next-intl'
import { defaultLocale } from '@/config'
import { pick } from 'lodash'

jest.mock('../../../redux/cart/cartSlice', () => ({
    selectCart: jest.fn(),
}))

const mockStore = configureStore([])

describe('OrderSummary', () => {
    let store: ReturnType<typeof mockStore>

    beforeEach(() => {
        store = mockStore({
            cart: {
                cartItems: [
                    { id: '1', qty: 2, productInstance: { price: 100 } },
                ],
                summary: {
                    subTotal: 200,
                    discount: 20,
                    vatPercent: 10,
                    vat: 18,
                    shipmentAndHandling: 10,
                    total: 208,
                },
                error: null,
                isLoading: false,
            },
        })
        ;(selectCart as jest.Mock).mockReturnValue({
            //@ts-ignore
            cart: store.getState()?.cart,
        })
    })

    const renderComponent = () =>
        render(
            <NextIntlClientProvider
                locale={defaultLocale}
                messages={pick(onmessage, [])}
            >
                <Provider store={store}>
                    <OrderSummary url="/checkout" />
                </Provider>
            </NextIntlClientProvider>
        )

    test('renders order summary fields correctly', () => {
        renderComponent()

        expect(screen.getByText('Order summary')).toBeInTheDocument()
        expect(screen.getByText('Subtotal')).toBeInTheDocument()
        expect(screen.getByText('$200')).toBeInTheDocument()
        expect(screen.getByText('Discount')).toBeInTheDocument()
        expect(screen.getByText('$20')).toBeInTheDocument()
        expect(screen.getByText('VAT(10%)')).toBeInTheDocument()
        expect(screen.getByText('$18')).toBeInTheDocument()
        expect(screen.getByText('Shipping And Handing')).toBeInTheDocument()
        expect(screen.getByText('$10')).toBeInTheDocument()
        const totalElements = screen.getAllByText('Total')

        expect(totalElements.length).toBeGreaterThan(0)
        expect(screen.getByText('$208')).toBeInTheDocument()
    })

    test('renders continue to checkout button correctly', () => {
        renderComponent()

        const buttons = screen.getAllByRole('button')
        buttons.map((button) => expect(button).toHaveTextContent('Checkout'))
    })

    test('disables continue to checkout button when cart is empty', () => {
        ;(selectCart as jest.Mock).mockReturnValue({
            cart: {
                cartItems: [],
                summary: {},
                error: null,
                isLoading: false,
            },
        })

        renderComponent()

        const buttons = screen.getAllByRole('button')
        buttons.map((button) => expect(button).toBeDisabled())
    })

    test('renders sticky bottom bar in mobile view', () => {
        renderComponent()

        const mobileButtons = screen.getAllByRole('button')

        mobileButtons.map((button) => expect(button).toBeInTheDocument())
    })
})
