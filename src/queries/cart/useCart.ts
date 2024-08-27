import {
    getCartData,
    GetResponseCart,
    setError,
    setLoading,
} from '@/redux/cart/cartSlice'
import { useMutation, useQuery } from '@tanstack/react-query'
import { useDispatch } from 'react-redux'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { useAppDispatch } from '@/redux/store'

interface CartItem {
    qty: number
    productInstanceId: string
}

export type PartialDataType = {
    paymentMethodId?: string
    shipmentMethodId?: string
    addressId?: string
    address?: {
        countryId: string
        cityId: string
        stateId: string
        postalAddress: string
        name: string
        phone: string
        location: {
            latitude: number
            longitude: number
        }
        postalCode: string
    }
    saveAddress?: true
    scheduleDate?: string
}

const addToCartAPI = async (item: CartItem) => {
    const response = await fetchWithAuth('/carts/item', {
        method: 'POST',
        body: JSON.stringify(item),
    })
    return response.json()
}

const deleteFromCartAPI = async (itemId: string): Promise<any> => {
    const response = await fetchWithAuth(`/carts/item/${itemId}`, {
        method: 'DELETE',
    })
    return response.json()
}

const updateCartItemQuantityAPI = async ({
    itemId,
    qty,
}: {
    itemId: string
    qty: number
}): Promise<any> => {
    const response = await fetchWithAuth(`/carts/item/${itemId}`, {
        method: 'PATCH',
        body: JSON.stringify({ qty }),
    })
    return response.json()
}

const clearCartAPI = async (): Promise<void> => {
    const response = await fetchWithAuth(`/carts/empty`, {
        method: 'PUT',
    })
    return response.json()
}

const mergeCartAPI = async (cartItems: CartItem[]): Promise<CartItem[]> => {
    const response = await fetchWithAuth(`/carts/merge`, {
        method: 'PUT',
        body: JSON.stringify(cartItems),
    })
    return response.json()
}

export const getCartAPI = async (): Promise<GetResponseCart> => {
    const response = await fetchWithAuth(`/carts/info`, {
        method: 'GET',
    })
    return response.json()
}

export type GetDeliveryDate = {
    success: boolean
    result: {
        timeStart: number
        timeEnd: number
        date: string
        dayOfMonth: number
        dayOfWeek: string
    }[]
}
export const getDeliveryDateAPI = async (
    shipmentMethodId: string
): Promise<GetDeliveryDate> => {
    const response = await fetchWithAuth(
        `/carts/delivery-options/${shipmentMethodId}`,
        {
            method: 'GET',
        }
    )
    return response.json()
}

const partialAddInfoAPI = async (data: PartialDataType) => {
    const response = await fetchWithAuth('/carts/info', {
        method: 'POST',
        body: JSON.stringify(data),
    })
    return await response.json()
}

export enum TypeOfPlaceOrder {
    STRIPE = 'STRIPE',
    ON_DELIVERY = 'ON_DELIVERY',
}

export enum PaymentIntentStatusEnum {
    CREATED,
    CREATION_FAILED,
    SUCCEEDED,
    PAYMENT_FAILED,
}

export type GetResponsePlaceOrderDataType = {
    success: boolean
    snackbar: {
        type: string
        message: {}
    }
    type: TypeOfPlaceOrder
    orderId: string
    data: {
        clientSecret?: string
        orderId: string
        userId: string
        status: PaymentIntentStatusEnum
        amount: number
        currency: string
        error?: Record<string, any>
    }
}

export const placeOrderAPI =
    async (): Promise<GetResponsePlaceOrderDataType> => {
        const response = await fetchWithAuth(`/carts/place-order`, {
            method: 'POST',
        })
        return response.json()
    }

export const useCartActions = () => {
    const dispatch = useDispatch()
    const dispatchFunc = useAppDispatch()

    const { mutate: addToCart } = useMutation({
        mutationFn: addToCartAPI,
        onMutate: () => {
            dispatch(setLoading(true))
        },
        onSuccess: (data) => {
            dispatchFunc(getCartData())

            dispatch(setLoading(false))
        },
        onError: (error: any) => {
            dispatch(setError(error.message))
            dispatch(setLoading(false))
        },
    })

    const { mutate: deleteItemFromCart } = useMutation({
        mutationFn: deleteFromCartAPI,
        onMutate: () => {
            dispatch(setLoading(true))
        },
        onSuccess: () => {
            dispatchFunc(getCartData())
            dispatch(setLoading(false))
        },
        onError: (error: any) => {
            dispatch(setError(error.message))
            dispatch(setLoading(false))
        },
    })
    const { mutate: updateCartItemQuantity } = useMutation({
        mutationFn: updateCartItemQuantityAPI,
        onMutate: () => {
            dispatch(setLoading(true))
        },
        onSuccess: () => {
            dispatchFunc(getCartData())
            dispatch(setLoading(false))
        },
        onError: (error: any) => {
            dispatch(setError(error.message))
            dispatch(setLoading(false))
        },
    })

    const { mutate: clearCartItems } = useMutation({
        mutationFn: clearCartAPI,
        onMutate: () => {
            dispatch(setLoading(true))
        },
        onSuccess: () => {
            dispatchFunc(getCartData())
            dispatch(setLoading(false))
        },
        onError: (error: any) => {
            dispatch(setError(error.message))
            dispatch(setLoading(false))
        },
    })

    const { mutate: mergeCartItems } = useMutation({
        mutationFn: mergeCartAPI,
        onMutate: () => {
            dispatch(setLoading(true))
        },
        onSuccess: () => {
            dispatchFunc(getCartData())
            dispatch(setLoading(false))
        },
        onError: (error: any) => {
            dispatch(setError(error.message))
            dispatch(setLoading(false))
        },
    })
    const { mutate: partialAddInfo } = useMutation({
        mutationFn: async (data: PartialDataType) =>
            await partialAddInfoAPI(data),
        onMutate: () => {
            dispatch(setLoading(true))
        },
        onSuccess: () => {
            dispatchFunc(getCartData())
            dispatch(setLoading(false))
        },
    })

    const { mutate: getDeliveryDates, data: deliveryDates } = useMutation({
        mutationFn: async (shipmentMethodId: string) =>
            await getDeliveryDateAPI(shipmentMethodId),
        onMutate: () => {
            dispatch(setLoading(true))
        },
        onSuccess: () => {
            dispatchFunc(getCartData())
            dispatch(setLoading(false))
        },
    })
    const { mutate: placeOrder, data: placeOrderData } = useMutation({
        mutationFn: placeOrderAPI,
        onMutate: () => {
            dispatch(setLoading(true))
        },
        onSuccess: () => {
            dispatchFunc(getCartData())
            dispatch(setLoading(false))
        },
    })
    const {
        data: cart,
        isLoading: isCartLoading,
        isError: isCartError,
    } = useQuery({ queryKey: ['cartData'], queryFn: getCartAPI })

    return {
        addToCart,
        deleteItemFromCart,
        clearCartItems,
        mergeCartItems,
        cart,
        isCartLoading,
        isCartError,
        updateCartItemQuantity,
        partialAddInfo,
        deliveryDates,
        getDeliveryDates,
        placeOrder,
        placeOrderData,
    }
}
