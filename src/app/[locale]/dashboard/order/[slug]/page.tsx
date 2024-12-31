'use client'

import React from 'react'

export default function OrderSlug() {
    const Orders = React.lazy(() => import('./_Orders'))

    return (
        <React.Suspense fallback={<div>Loading...</div>}>
            <Orders />
        </React.Suspense>
    )
}
