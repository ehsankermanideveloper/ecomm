import dynamic from 'next/dynamic'
import type { FC } from 'react'

const Cart = dynamic(() => import('@/components/checkout/cart/Cart'))
interface pageProps {}

const page: FC<pageProps> = ({}) => {
    return <Cart />
}
export default page
