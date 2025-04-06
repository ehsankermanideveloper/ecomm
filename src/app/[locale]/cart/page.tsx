'use client'

import Cart from '@/components/checkout/cart/Cart'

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
    return <Cart />
}
