import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import '@testing-library/jest-dom'
import { Provider } from 'react-redux'
import configureStore from 'redux-mock-store'
import { getCartData } from '../../../redux/cart/cartSlice'
import { useCartActions } from '../../../queries/cart/useCart'
import CartPage from './cartPage'
import { NextIntlClientProvider } from 'next-intl'
import { defaultLocale } from '@/config'
import { pick } from 'lodash'
import messages from "../../../../messages/en.json";


jest.mock('../../../queries/cart/useCart', () => ({
    useCartActions: jest.fn(),
}))

jest.mock('../../../redux/cart/cartSlice', () => ({
    getCartData: jest.fn(),
    selectCart: jest.fn(() => ({
        cart: {
            cartItems: [
                {
                    id: '1',
                    qty: 2,
                    productInstance: {
                        slug: 'product-slug',
                        price: 100,
                        product: {
                            id: 'product-id',
                            name: 'Test Product',
                            modelName: 'Model 1',
                            galleries: [
                                { file: { link: '/test-image-url' } },
                            ],
                        },
                        fieldsValue: [
                            {
                                id: 'field1',
                                field: { name: 'Color' },
                                value: 'Red',
                            },
                        ],
                        store: { name: 'Test Store' },
                    },
                },
            ],
        },
        error: null,
        isLoading: false,
    })),
}))

const mockStore = configureStore([])

describe('CartPage', () => {
    let store: ReturnType<typeof mockStore>
    let mockUpdateCartItemQuantity: jest.Mock
    let mockDeleteItemFromCart: jest.Mock

    beforeEach(() => {
        store = mockStore({})
        mockUpdateCartItemQuantity = jest.fn()
        mockDeleteItemFromCart = jest.fn()

        ;(useCartActions as jest.Mock).mockReturnValue({
            updateCartItemQuantity: mockUpdateCartItemQuantity,
            deleteItemFromCart: mockDeleteItemFromCart,
        })
    })

    test('renders cart items correctly', () => {
        render(
            <NextIntlClientProvider
            locale={defaultLocale}
            messages={pick(messages, [])}
        >
            <Provider store={store}>
                <CartPage />
            </Provider>
        </NextIntlClientProvider>
        )

        expect(screen.getByText('Test Product')).toBeInTheDocument()
        expect(screen.getByText('Model 1')).toBeInTheDocument()
        expect(screen.getByText('$100')).toBeInTheDocument()
        expect(screen.getByText('Test Store')).toBeInTheDocument()
        expect(screen.getByText('Color:')).toBeInTheDocument()
        expect(screen.getByText('Red')).toBeInTheDocument()
        expect(screen.getByText('2')).toBeInTheDocument()
    })

    // test('calls updateCartItemQuantity on add click', () => {
    //     render(
    //         <Provider store={store}>
    //             <CartPage />
    //         </Provider>
    //     )

    //     fireEvent.click(screen.getByRole('button', { name: /add/i }))
    //     expect(mockUpdateCartItemQuantity).toHaveBeenCalledWith({
    //         itemId: '1',
    //         qty: 3,
    //     })
    // })

    // test('calls updateCartItemQuantity on minus click', () => {
    //     render(
    //         <Provider store={store}>
    //             <CartPage />
    //         </Provider>
    //     )

    //     fireEvent.click(screen.getByRole('button', { name: /minus/i }))
    //     expect(mockUpdateCartItemQuantity).toHaveBeenCalledWith({
    //         itemId: '1',
    //         qty: 1,
    //     })
    // })

    // test('calls deleteItemFromCart on trash click', () => {
    //     render(
    //         <Provider store={store}>
    //             <CartPage />
    //         </Provider>
    //     )

    //     fireEvent.click(screen.getByRole('button', { name: /trash/i }))
    //     expect(mockDeleteItemFromCart).toHaveBeenCalledWith('1')
    // })

    // test('dispatches getCartData on mount', () => {
    //     render(
    //         <Provider store={store}>
    //             <CartPage />
    //         </Provider>
    //     )

    //     expect(store.getActions()).toContainEqual(getCartData())
    // })
})
