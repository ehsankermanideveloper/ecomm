'use client'

import Cart, { StepKey } from '@/components/checkout/cart/Cart'

// export async function generateMetadata() {
//     return {
//         robots: {
//             index: false,
//             follow: false,
//         },
//     }
// }

export default function CartPage() {
    return <Cart step={'cart' as StepKey}/>
}
