'use client'
import { addCartIdToCookies } from '@/queries/cart/cartId'
import { mergeCartAPI, useCartActions } from '@/queries/cart/useCart'
import useUserData from '@/queries/user/useUserData'
import { useEffect, type FC } from 'react'

interface GetInitialDataProps {}

const GetInitialData: FC<GetInitialDataProps> = ({}) => {
    const { getData, setCartData, cart } = useCartActions()
    const { refetch, userData, accessToken } = useUserData()

    useEffect(() => {
        if (userData && accessToken && cart?.userId === null) {
            mergeCartAPI({ accessToken }).then((cart) => {
                if (cart?.result?.id) {
                    setCartData(cart?.result)
                    addCartIdToCookies({ cartId: cart.result.id })
                } else {
                    getData()
                }
            })
        }
    }, [userData, accessToken])

    useEffect(() => {
        if (!userData) refetch()
    }, [])

    return null
}
export default GetInitialData