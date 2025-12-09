import dynamic from 'next/dynamic'

const Cart = dynamic(() => import('@/components/checkout/cart/Cart'))

export async function generateMetadata() {
    return {
        robots: {
            index: false,
            follow: false,
        },
    }
}

export default function CartPage() {
    return <Cart />
}
