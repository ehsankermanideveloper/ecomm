'use client'
import AccountHeader from '@/components/account/AccountHeader'
import CartHeader from '@/components/checkout/cart/CartHeader'
import WishlistHeader from '@/components/wishlist/WishlistHeader'
import StartSellingButtonOnHeader from '@/feature/startSelling/components/StartSellingButtonOnHeader'
import { getCartAPI } from '@/queries/cart/useCart'
import { getUserDataInit } from '@/queries/user/getUserData'

export default  function UserInfo() {
    // const [userRes, cartRes] = await Promise.all([
    //     getUserDataInit(),
    //     getCartAPI(),
    // ])

    // const user = userRes?.result ?? null
    // const cart = cartRes?.result ?? null

    return (
        <ul className="z-30 my-auto flex h-11 min-w-fit items-center justify-center gap-6">
            <li>
                <CartHeader/>
            </li>
            <li>
                <WishlistHeader />
            </li>
            <li>
                <StartSellingButtonOnHeader />
            </li>
            <li>
                <AccountHeader  />
            </li>
        </ul>
    )
}
