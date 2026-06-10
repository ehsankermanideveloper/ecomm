import { CartData } from '@/redux/cart/cartSlice'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'
import { getCartId, newCartId } from './cartId'

export const getCartAPI = async (): Promise<Response<CartData>> => {
    const cartId = await getCartId()

    const response = await fetchWithAuth(`/v2/carts/${cartId}`, {
        method: 'GET',
    })
        .then(async (data) => {
            if (
                data.status == 400 ||
                data.status == 404 ||
                data.status == 500
            ) {
                await newCartId()
            }
            return data
        })
        .catch((error) => {
            console.log({ error })
            return null
        })

    return response?.json()
}
