import dynamic from 'next/dynamic'

const Cart = dynamic(() => import('@/components/checkout/cart/Cart'), {
    ssr: false,
})
export default function CartPage() {
    return <Cart />
}
