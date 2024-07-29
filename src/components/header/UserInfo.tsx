'use client'
import { useContext, type FC } from 'react'
import AccountHeader from '../account/AccountHeader'
import WishlistHeader from '../wishlist/WishlistHeader'
import CartHeader from '@/components/checkout/cart/CartHeader'

interface UserInfoProps {}

const UserInfo: FC<UserInfoProps> = ({}) => {
    return (
        <ul className="my-auto flex h-11 min-w-fit flex-row justify-center gap-6">
            <li className="flex flex-row">
                <AccountHeader />
            </li>
            <li className="flex flex-row">
                <WishlistHeader />
            </li>
            <li className="flex flex-row">
                <CartHeader />
            </li>
        </ul>
    )
}
export default UserInfo
