'use client'
import dynamic from 'next/dynamic'

export default function page() {
    const ReviewPage = dynamic(() => import('@/components/dashboard/reviews'))
    return <ReviewPage />
}
