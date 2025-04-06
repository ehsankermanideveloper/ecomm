'use client'
// import Cart from '@/components/checkout/cart/Cart'
import dynamic from 'next/dynamic'
import { Suspense } from 'react'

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
