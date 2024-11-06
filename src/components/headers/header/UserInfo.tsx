'use client'
import AccountHeader from '@/components/account/AccountHeader'
import CartHeader from '@/components/checkout/cart/CartHeader'
import WishlistHeader from '@/components/wishlist/WishlistHeader'

export default function UserInfo({}) {
    return (
        <ul className="z-30 my-auto flex h-11 min-w-fit items-center justify-center gap-6">
            <li>
                <AccountHeader />
            </li>
            <li>
                <WishlistHeader />
            </li>
            <li>
                <CartHeader />
            </li>
        </ul>
    )
}
