import React from 'react'

export default function page() {
    const ReviewPage = React.lazy(
        () => import('@/components/dashboard/reviews')
    )
    return (
        <React.Suspense fallback={<div>Loading...</div>}>
            <ReviewPage />
        </React.Suspense>
    )
}
