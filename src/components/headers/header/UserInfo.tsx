import dynamic from 'next/dynamic'

export default function UserInfo({}) {
    const AccountHeader = dynamic(
        () => import('@/components/account/AccountHeader')
    )
    const CartHeader = dynamic(
        () => import('@/components/checkout/cart/CartHeader')
    )
    const WishlistHeader = dynamic(
        () => import('@/components/wishlist/WishlistHeader')
    )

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
