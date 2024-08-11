'use client'
import CartHeader from '@/components/checkout/cart/CartHeader'
import getFavorite from '@/queries/wishlists/getFavorite'
import { useQuery } from '@tanstack/react-query'
import { useEffect } from 'react'
import AccountHeader from '../account/AccountHeader'
import WishlistHeader from '../wishlist/WishlistHeader'

export default function UserInfo({}) {
    const { data: wishlist } = useQuery({
        queryKey: ['get-favorite'],
        queryFn: getFavorite,
    })

    useEffect(() => {
        console.log(wishlist)
    }, [wishlist])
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
