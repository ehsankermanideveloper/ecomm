'use client'
<<<<<<< HEAD
// import Cart from '@/components/checkout/cart/Cart'
import dynamic from 'next/dynamic'
import { Suspense } from 'react'
=======

import Cart from '@/components/checkout/cart/Cart'
>>>>>>> 6c8779a79cb7f25bfd0b2535e38ddb693895f453

// export async function generateMetadata({
//     params,
// }: {
//     params: { locale: string }
// }) {
//     const t = await import(`../../../../messages/${params.locale}.json`)

//     return {
//         title: t['shopping-cart'],
//     }
// }

export default function CartPage() {
    const Cart = dynamic(() => import('@/components/checkout/cart/Cart'))

    return <Cart />
}
