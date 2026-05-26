import Cart from '@/components/checkout/cart/Cart'
import type { FC } from 'react'

interface pageProps {}

const page: FC<pageProps> = ({}) => {
    return <Cart step="payment" />
}
export default page
