import dynamic from 'next/dynamic'

const Cart = dynamic(() => import('@/components/checkout/cart/Cart'))
export default function CartPage() {
    return <Cart />
}
