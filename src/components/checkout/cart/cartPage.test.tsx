// import { fireEvent, render, screen } from '@testing-library/react'
// import '@testing-library/jest-dom'
// import { Provider } from 'react-redux'
// import configureMockStore from 'redux-mock-store'
// import { useCartActions } from '@/queries/cart/useCart'
// import CartPage from './cartPage'
// import { NextIntlClientProvider } from 'next-intl'
// import { defaultLocale } from '@/config'
// import { pick } from 'lodash'

// // Mock the Next.js `Image` component
// jest.mock('next/image', () => ({
//     __esModule: true,
//     default: ({ src, alt }:{src:string,alt:string}) => <img src={src} alt={alt} />,
// }))

// // Mock the `useCartActions` hook
// jest.mock('@/queries/cart/useCart')

// const mockThunk =
//     ({ dispatch, getState }) =>
//     (next) =>
//     (action) => {
//         if (typeof action === 'function') {
//             return action(dispatch, getState)
//         }

//         return next(action)
//     }

// const middlewares = [mockThunk]
// const mockStore = configureMockStore(middlewares)

// describe('CartPage Component', () => {
//     let store
//     let mockUseCartActions

//     beforeEach(() => {
//         store = mockStore({
//             cart: {
//                 cart: {
//                     cartItems: [
//                         {
//                             id: '1',
//                             qty: 2,
//                             productInstance: {
//                                 product: {
//                                     id: '1',
//                                     name: 'Product 1',
//                                     modelName: 'Model 1',
//                                     galleries: [
//                                         { file: { link: '/img/product1.jpg' } },
//                                     ],
//                                 },
//                                 slug: 'product-1',
//                                 price: 100,
//                                 store: { name: 'Store 1' },
//                                 fieldsValue: [
//                                     {
//                                         id: '1',
//                                         field: { name: 'Color' },
//                                         value: 'Red',
//                                     },
//                                 ],
//                             },
//                         },
//                     ],
//                 },
//                 isLoading: false,
//                 error: null,
//             },
//         })

//         mockUseCartActions = {
//             updateCartItemQuantity: jest.fn(),
//             deleteItemFromCart: jest.fn(),
//         }
//         ;(useCartActions as jest.Mock).mockReturnValue(mockUseCartActions)
//     })

//     const renderComponent = () =>
//         render(
//             <NextIntlClientProvider
//                 locale={defaultLocale}
//                 messages={pick(onmessage, [])}
//             >
//                 <Provider store={store}>
//                     <CartPage />
//                 </Provider>
//             </NextIntlClientProvider>
//         )

//     test('renders cart items correctly', () => {
//         renderComponent()

//         expect(screen.getByText('Product 1')).toBeInTheDocument()
//         expect(screen.getByText('Model 1')).toBeInTheDocument()
//         expect(screen.getByText('$100')).toBeInTheDocument()
//         expect(screen.getByText('Store 1')).toBeInTheDocument()
//         expect(screen.getByText('Color:')).toBeInTheDocument()
//         expect(screen.getByText('Red')).toBeInTheDocument()
//     })

//     test('calls updateCartItemQuantity on quantity increase', () => {
//         renderComponent()

//         fireEvent.click(screen.getByTestId('add'))

//         expect(mockUseCartActions.updateCartItemQuantity).toHaveBeenCalledWith({
//             itemId: '1',
//             qty: 3,
//         })
//     })

//     test('calls updateCartItemQuantity on quantity decrease', () => {
//         renderComponent()

//         fireEvent.click(screen.getByTestId('minus'))

//         expect(mockUseCartActions.updateCartItemQuantity).toHaveBeenCalledWith({
//             itemId: '1',
//             qty: 1,
//         })
//     })

//     test('calls deleteItemFromCart on item delete', () => {
//         renderComponent()

//         fireEvent.click(screen.getByTestId('trash'))

//         expect(mockUseCartActions.deleteItemFromCart).toHaveBeenCalledWith('1')
//     })
// })
