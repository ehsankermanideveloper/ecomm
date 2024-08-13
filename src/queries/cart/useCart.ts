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
import { useEffect } from 'react'

interface CartItem {
    qty: number
    productInstanceId: string
}

const addToCartAPI = async (item: CartItem) => {
    const response = await fetchWithAuth('/cart/add', {
        method: 'POST',
        body: JSON.stringify(item),
    })
    return response.json()
}

const deleteFromCartAPI = async (itemId: string): Promise<any> => {
    const response = await fetchWithAuth(`/cart/item/${itemId}`, {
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
    const response = await fetchWithAuth(`/cart/item/${itemId}`, {
        method: 'PATCH',
        body: JSON.stringify({qty}),
    })
    return response.json()
}

const clearCartAPI = async (): Promise<void> => {
    const response = await fetchWithAuth(`/cart/empty`, {
        method: 'PUT',
    })
    return response.json()
}

const mergeCartAPI = async (cartItems: CartItem[]): Promise<CartItem[]> => {
    const response = await fetchWithAuth(`/cart/merge`, {
        method: 'PUT',
        body: JSON.stringify(cartItems),
    })
    return response.json()
}

export const getCartAPI = async (): Promise<GetResponseCart> => {
    const response = await fetchWithAuth(`/cart/get`, {
        method: 'GET',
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
    }
}
