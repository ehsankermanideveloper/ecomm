'use client'

import { Response } from '@/queries/types'
import { getCartAPI } from '@/queries/cart/useCart'
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'
import { RootState } from '../store'
import { FormattedPrice } from '@/queries/types'
import { AddressType } from '@/queries/addresses/addresses'

export interface CartItem {
    id: string
    qty: number
    productInstanceId: string
    productInstance: {
        title: string
        slug: string
        uniqueSlug: string
        amount: number
        formattedPrice: FormattedPrice
        price: number
        currency?: {
            name: string
            symbol: string
        }
        store: {
            id: string
            name: string
            slug: string
            code: string
        }
        fieldsValue: {
            type: 'select' | 'color' | 'multi_select'

            id: string
            fieldId: string

            field: {
                name: string
                fieldName: string
                affectPrice: boolean
            }
            options: [
                {
                    name: string
                    value: string
                },
            ]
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

type CartSetting = {
    paymentMethodMessages?: string[]
    paymentRules: [
        {
            id: string
            maximum: number | null
            minimum: number | null
            relation: {
                name: string
            }
        },
    ]
    shippingRules: [
        {
            id: string
            maximum: number | null
            minimum: number | null
            relation: {
                title: string
            }
        },
        {
            id: string
            maximum: number | null
            minimum: number | null
            relation: {
                title: string
            }
        },
    ]
    minOrderAmount: number
    errors?: string[]
    canPlaceOrder?: boolean
}

type CartSummary = {
    subTotal: FormattedPrice
    discount: FormattedPrice
    vatPercent: FormattedPrice
    vat: FormattedPrice
    shipmentAndHandling: FormattedPrice
    total: FormattedPrice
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
    activationMessage?: string
}
export type AvailablePaymentMethod = {
    id: string
    name: string
    description: string
    active: boolean
    iconLink: string
    handlerName: string
    activationMessage?: string
}

export interface CartData {
    id?: string
    status?: number
    userId?: string
    invoiceId?: null | string
    shipmentMethodId?: null | string
    address?: null | AddressType
    paymentMethodId?: null | string
    scheduleDate?: null | string
    setting?: CartSetting | null
    discountCode?: {
        id: string
        createdAt: string
        updatedAt: string
        deletedAt: string
        discountId: string
        code: string
        userId: string
        usageStatus: string
        discount: {
            id: string
            createdAt: string
            updatedAt: string
            deletedAt: string
            name: string
            isPublic: boolean
            type: string
            value: number
            rule: {
                uniqueCode: boolean
                maxUsageCount: number
                maxUsageAmount: number
            }
            expirationDate: string
            status: string
        }
    }
    cartItems?: CartItem[]
    summary?: CartSummary
    availableShipmentMethods?: AvailableShipmentMethod[]
    availablePaymentMethods?: AvailablePaymentMethod[]
}

interface CartState {
    cart: CartData | null
    isLoading: boolean
    error: string | null
}

const initialState: CartState = {
    cart: {
        setting: null,
        availableShipmentMethods: [],
        availablePaymentMethods: [],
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

export const getCartData = createAsyncThunk(
    'cart/getCart',
    async (_, { rejectWithValue }) => {
        try {
            const response: Promise<Response<CartData>> = getCartAPI()
            if (response) {
                return response
            } else {
                return rejectWithValue('Failed to fetch cart data')
            }
        } catch (error) {
            return rejectWithValue('Failed to fetch cart data')
        }
    }
)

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
        setCart(state, action: PayloadAction<CartData>) {
            state.cart = action.payload
            state.error = ''
            state.isLoading = false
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
                (state, action: PayloadAction<Response<CartData>>) => {
                    if (action?.payload?.result) {
                        state.isLoading = false
                        state.error = null
                        state.cart = action.payload.result
                    }
                }
            )
            .addCase(getCartData.rejected, (state, action) => {
                state.isLoading = false
                state.error = action.payload as string
            })
    },
})

export const { setLoading, setError, setCart } = cartSlice.actions

export const selectCart = (state: RootState) => state.cart

export default cartSlice.reducer
