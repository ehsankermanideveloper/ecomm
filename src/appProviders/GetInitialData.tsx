'use client'
import { addCartIdToCookies } from '@/queries/cart/cartId'
import { mergeCartAPI, useCartActions } from '@/queries/cart/useCart'
import useUserData from '@/queries/user/useUserData'
import { useEffect, type FC } from 'react'

interface GetInitialDataProps {}

const GetInitialData: FC<GetInitialDataProps> = ({}) => {
    const { getData, setCartData, cart } = useCartActions()
    const { userData, accessToken, isUserReady } = useUserData()

    useEffect(() => {
        if (!isUserReady) return

        if (userData && accessToken && cart?.userId === null) {
            mergeCartAPI({ accessToken }).then((mergedCart) => {
                if (mergedCart?.success && mergedCart?.result?.id) {
                    setCartData(mergedCart.result)
                    addCartIdToCookies({ cartId: mergedCart.result.id })
                } else {
                    getData()
                }
            })
        } else {
            getData()
        }
    }, [userData, accessToken, isUserReady])

    return null
}
export default GetInitialData
