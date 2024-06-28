import type { FC } from 'react'
import AccountHeader from '../account/AccountHeader'
import CartHeader from '../cart/CartHeader'
import WishlistHeader from '../wishlist/WishlistHeader'

interface UserInfoProps {}

const UserInfo: FC<UserInfoProps> = ({}) => {
    return (
        <ul className="my-auto flex h-11 flex-row justify-center gap-6 min-w-fit">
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
