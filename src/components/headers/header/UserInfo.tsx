import AccountHeader from '@/components/account/AccountHeader'
import CartHeader from '@/components/checkout/cart/CartHeader'
import WishlistHeader from '@/components/wishlist/WishlistHeader'
import StartSellingButtonOnHeader from '@/feature/startSelling/components/StartSellingButtonOnHeader'

export default function UserInfo({}) {
    return (
        <ul className="z-30 my-auto flex h-11 min-w-fit items-center justify-center gap-6">
            <li>
                <StartSellingButtonOnHeader />
            </li>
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
