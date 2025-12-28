import dynamic from 'next/dynamic'

const Cart = dynamic(() => import('@/components/checkout/cart/Cart'), {
    ssr: false,
})

export async function generateMetadata() {
    return {
        robots: {
            index: process.env.NEXT_PUBLIC_SITE_URL === 'https://4sough.com',
            follow: process.env.NEXT_PUBLIC_SITE_URL === 'https://4sough.com',
        },
    }
}

export default function CartPage() {
    return <Cart />
}
