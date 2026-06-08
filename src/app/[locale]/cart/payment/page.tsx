'use client'

import Cart, { StepKey } from '@/components/checkout/cart/Cart'
import type { FC } from 'react'

interface pageProps {}

const page: FC<pageProps> = ({}) => {
    return <Cart step={'payment' as StepKey} />
}
export default page
