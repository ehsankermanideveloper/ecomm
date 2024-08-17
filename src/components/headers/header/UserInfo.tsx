'use client'
import AccountHeader from '@/components/account/AccountHeader'
import CartHeader from '@/components/checkout/cart/CartHeader'
import WishlistHeader from '@/components/wishlist/WishlistHeader'
import getFavorite from '@/queries/wishlists/getFavorite'
import { useQuery } from '@tanstack/react-query'

export default function UserInfo({}) {
    const { data: wishlist } = useQuery({
        queryKey: ['get-favorite'],
        queryFn: getFavorite,
    })

    return (
        <ul className="my-auto flex h-11 min-w-fit flex-row justify-center gap-6">
            <li className="flex flex-row">
                <AccountHeader />
            </li>
            <li className="flex flex-row">
                <WishlistHeader {...wishlist} />
            </li>
            <li className="flex flex-row">
                <CartHeader />
            </li>
        </ul>
    )
}
