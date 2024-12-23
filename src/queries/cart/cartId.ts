'use client'
import { GetResponseCart } from '@/redux/cart/cartSlice'
import Cookies from 'js-cookie'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'

export const CreateNewGestCart = async (): Promise<GetResponseCart> => {
    const response = await fetchWithAuth('/carts', {
        method: 'POST',
        headers: {},
    })
    return await response.json()
}

export const getCartId = async (): Promise<string> => {
    const cartId = await Cookies.get('cartId')

    if (cartId) return cartId
    const newCart = await CreateNewGestCart()
    if (newCart?.result?.id) {
        await addCartIdToCookies({ cartId: newCart?.result?.id })
        return newCart?.result?.id
    }
    return ''
}

export const newCartId = async (): Promise<string> => {
    await clearCartIdFromCookies()
    const cartId = await getCartId()
    return cartId
}

export const addCartIdToCookies = async ({ cartId }: { cartId: string }) => {
    await Cookies.set('cartId', cartId, { expires: 10, path: '/' })
}

export const getCartIdFromCookies = async (): Promise<string | undefined> => {
    const cartId = await Cookies.get('cartId')

    return cartId
}

export const clearCartIdFromCookies = async (): Promise<undefined> => {
    await Cookies.remove('cartId')
    return
}
