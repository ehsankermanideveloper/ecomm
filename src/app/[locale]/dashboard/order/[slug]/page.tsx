'use client'
import dynamic from 'next/dynamic'

export default function OrderSlug() {
    const Orders = dynamic(() => import('./_Orders'), {
        ssr: false,
    })
    return <Orders />
}
