import CartHeader from '@/components/checkout/cart/CartHeader'
import WishlistHeader from '@/components/wishlist/WishlistHeader'
import dynamic from 'next/dynamic'
import { Suspense } from 'react'

export default function UserInfo({}) {
    const AccountHeader = dynamic(
        () => import('@/components/account/AccountHeader')
    )

    return (
        <Suspense>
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
        </Suspense>
    )
}
