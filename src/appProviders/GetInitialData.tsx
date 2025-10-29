'use client'
import { cartData } from '@/components/aboutUs/aboutUsData'
import { addCartIdToCookies } from '@/queries/cart/cartId'
import { mergeCartAPI, useCartActions } from '@/queries/cart/useCart'
import useUserData from '@/queries/user/useUserData'
import { useEffect, type FC } from 'react'

interface GetInitialDataProps {}

const GetInitialData: FC<GetInitialDataProps> = ({}) => {
    const { refetch } = useUserData()
    const { getData, setCartData, cart } = useCartActions()
    const { userData, accessToken } = useUserData()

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
        refetch()
    }, [])

    return null
}
export default GetInitialData
