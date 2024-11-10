import { getCartAPI } from '@/queries/cart/useCart'
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'
import { RootState } from '../store'
import { FormattedPrice } from '@/queries/types'

// Define the structure of a cart item
export interface CartItem {
    id: string
    qty: number
    productInstanceId: string
    productInstance: {
        title: string
        slug: string
        uniqueSlug: string
        amount: number
        formattedPrice:FormattedPrice
        price: number
        store: {
            id: string
            name: string
            slug: string
            code: string
        }
        fieldsValue: {
            id: string
            fieldId: string
            optionId: string
            value: string
            type: string
            field: {
                name: string
                fieldName: string
                affectPrice: boolean
            }
        }[]
        product: {
            id: string
            name: string
            modelName: string
            galleries: [
                {
                    id: string
                    file: {
                        mimeType: string
                        link: string
                    }
                },
            ]
        }
    }
}

type CartSummary = {
    subTotal: FormattedPrice
    discount: FormattedPrice
    vatPercent: FormattedPrice
    vat: FormattedPrice
    shipmentAndHandling: FormattedPrice
    total: FormattedPrice
}

export type AddressCart = {
    city: {
        id: string
        tz: string
        name: string
        stateId: string
        isActive: boolean
        createdAt: string | null
        deletedAt: string | null
    }
    name: string
    type: string
    phone: string
    state: {
        id: string
        name: string
        isActive: boolean
        location: {}
        countryId: string
        createdAt: string
        deletedAt: null
    }
    cityId: string
    userId: string
    country: {
        id: string
        name: string
        isActive: boolean
        createdAt: string
        deletedAt: null
        phoneCode: string
    }
    stateId: string
    isActive: boolean
    location: {
        address: string
        latitude: number
        longitude: number
    }
    countryId: string
    oneTimeUse: boolean
    postalCode: string
    postalAddress: string
}

export type AvailableShipmentMethod = {
    id: string
    title: string
    description: string
    duration: {
        days: number
        hours: number
    }
    cost: number
    active: boolean
}
export type AvailablePaymentMethod = {
    id: string
    name: string
    description: string
    active: boolean
}

export interface CartData {
    id: string
    status: number
    userId: string
    invoiceId: null | string
    shipmentMethodId: null | string
    address: null | AddressCart
    paymentMethodId: null | string
    scheduleDate: null | string
    cartItems: CartItem[]
    summary: CartSummary
    availableShipmentMethods: AvailableShipmentMethod[]
    availablePaymentMethods: AvailablePaymentMethod[]
}

// Define the structure of the response from the API
export interface GetResponseCart {
    result: CartData
    success: boolean
}

// Define the initial state of the cart
interface CartState {
    cart: CartData | null
    isLoading: boolean
    error: string | null
}

// Initial state
const initialState: CartState = {
    cart: {
        id: null,
        availableShipmentMethods: [],
        availablePaymentMethods: [],
        status: null,
        userId: null,
        invoiceId: null,
        shipmentMethodId: null,
        address: null,
        paymentMethodId: null,
        scheduleDate: null,
        cartItems: [],
        summary: {
            subTotal: {
                fixed: { value: 0, currency: { symbol: '', name: '' } },
            },
            discount: {
                fixed: { value: 0, currency: { symbol: '', name: '' } },
            },
            vatPercent: {
                fixed: { value: 0, currency: { symbol: '', name: '' } },
            },
            vat: { fixed: { value: 0, currency: { symbol: '', name: '' } } },
            shipmentAndHandling: {
                fixed: { value: 0, currency: { symbol: '', name: '' } },
            },
            total: { fixed: { value: 0, currency: { symbol: '', name: '' } } },
        },
    },
    isLoading: false,
    error: null,
}
// Async thunk to get cart data
export const getCartData = createAsyncThunk(
    'cart/getCart',
    async (_, { rejectWithValue }) => {
        try {
            const response: GetResponseCart = await getCartAPI()
            if (response.success) {
                return response.result
            } else {
                return rejectWithValue('Failed to fetch cart data')
            }
        } catch (error) {
            return rejectWithValue('Failed to fetch cart data')
        }
    }
)

// Create a slice of the store
const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        setLoading(state, action: PayloadAction<boolean>) {
            state.isLoading = action.payload
        },
        setError(state, action: PayloadAction<string | null>) {
            state.error = action.payload
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(getCartData.pending, (state) => {
                state.isLoading = true
                state.error = null
            })
            .addCase(
                getCartData.fulfilled,
                (state, action: PayloadAction<CartData>) => {
                    state.isLoading = false
                    state.error = null
                    state.cart = action.payload
                }
            )
            .addCase(getCartData.rejected, (state, action) => {
                state.isLoading = false
                state.error = action.payload as string
            })
    },
})

// Export actions
export const { setLoading, setError } = cartSlice.actions

// Selector to get cart state
export const selectCart = (state: RootState) => state.cart

// Export the reducer
export default cartSlice.reducer
