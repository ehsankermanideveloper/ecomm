'use client'
import dynamic from 'next/dynamic'

export default function Page() {
    const CustomerProfile = dynamic(() => import('./_components'))

    return <CustomerProfile />
}
