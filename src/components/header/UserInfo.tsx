'use client'
import CartHeader from '@/components/checkout/cart/CartHeader'
import getWishlistData from '@/queries/wishlists/useGetWishlists'
import { useQuery } from '@tanstack/react-query'
import AccountHeader from '../account/AccountHeader'
import WishlistHeader from '../wishlist/WishlistHeader'

export default async function UserInfo({}) {
    const { data: wishlist } = useQuery({
        queryFn: () => getWishlistData(),
        queryKey: ['wishlistData'],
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
