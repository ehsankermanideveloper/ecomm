'use client'

import { Galleries } from '@/components/modals/product-gallery/type'
import { FieldsValueProduct } from '@/components/product/type'
import { AddressType } from '@/queries/addresses/addresses'
import { FormattedPrice, PhoneNumber } from '@/queries/types'
import { getCartAPI } from '@/queries/cart/cartApi'
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'
import { RootState } from '../store'

export const getCart = createAsyncThunk(
    'cart/getCart',
    async (_, { rejectWithValue }) => {
        const response = await getCartAPI()

        if (response?.success && response?.result) {
            return response.result
        }

        return rejectWithValue(
            response?.snackbar?.message || 'Failed to fetch cart'
        )
    }
)

export enum StatusBannerValue {
    INVENTORY_CHANGE = 'inventory_change',
    PRICE_CHANGE = 'price_change',
    DISCOUNT_CHANGE = 'discount_change',
}

export type StatusBannerVariant = 'warning' | 'success' | 'error' | 'info'

export type InventoryChangeMetadata = {
    oldQty: number
    newQty: number
    availableStock: number
}

export type PriceChangeMetadata = {
    oldPrice: number
    newPrice: number
}

export type DiscountChangeMetadata = {
    oldDiscountPercent: number
    newDiscountPercent: number
    newFinalPrice: number
}

export type StatusBanner =
    | {
          value: StatusBannerValue.INVENTORY_CHANGE
          title: string
          description: string
          variant: StatusBannerVariant
          metadata: InventoryChangeMetadata
      }
    | {
          value: StatusBannerValue.PRICE_CHANGE
          title: string
          description: string
          variant: StatusBannerVariant
          metadata: PriceChangeMetadata
      }
    | {
          value: StatusBannerValue.DISCOUNT_CHANGE
          title: string
          description: string
          variant: StatusBannerVariant
          metadata: DiscountChangeMetadata
      }

export type StatusBanners = StatusBanner[]

export interface CartItem {
    id: string
    qty: number
    productInstanceId: string
    statusBanners?: StatusBanners
    productInstance: {
        title: string
        slug: string
        uniqueSlug: string
        amount: number
        formattedPrice: FormattedPrice
        gallery?: Galleries[]
        productIdentifier: string | null
        sku: string | null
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
        fieldsValue: FieldsValueProduct[]
        product: {
            code: string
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

type CartAddress = AddressType & {
    isRecipientMyself: boolean
    name?: string
    phone?: string
    phoneFormatted: PhoneNumber

}

export interface CartData {
    id?: string
    status?: number
    userId?: string
    invoiceId?: null | string
    shipmentMethodId?: null | string
    address?: null | CartAddress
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
    changedItems?: CartItem[]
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
            state.changedItems = action.payload?.cartItems?.filter(
                (item) => item?.statusBanners && item?.statusBanners?.length > 0
            )

            state.cart = {
                ...action.payload,
            }
            state.error = ''
            state.isLoading = false
        },
        dismissStatusBanners(state) {
            if (!state.cart?.cartItems) return
            state.changedItems = []
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(getCart.pending, (state) => {
                state.isLoading = true
                state.error = null
            })
            .addCase(getCart.fulfilled, (state, action) => {
                state.changedItems = action.payload?.cartItems?.filter(
                    (item) =>
                        item?.statusBanners && item?.statusBanners?.length > 0
                )
                state.cart = {
                    ...action.payload,
                }
                state.error = null
                state.isLoading = false
            })
            .addCase(getCart.rejected, (state, action) => {
                state.isLoading = false
                state.error =
                    (action.payload as string) ||
                    action.error.message ||
                    'Failed to fetch cart'
            })
    },
})

export const { setLoading, setError, setCart, dismissStatusBanners } =
    cartSlice.actions

export const selectCart = (state: RootState) => state.cart

export default cartSlice.reducer
