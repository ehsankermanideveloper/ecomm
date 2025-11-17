'use client'
import dynamic from 'next/dynamic'
import { Suspense } from 'react'

export default function CategoryPage() {
    const CategoryMobile = dynamic(() => import('./CategoryMobile'))

    return (
        <Suspense>
            <CategoryMobile />
        </Suspense>
    )
}
