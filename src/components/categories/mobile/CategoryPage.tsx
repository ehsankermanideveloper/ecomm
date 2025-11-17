'use client'
import dynamic from 'next/dynamic'
import { Suspense } from 'react'

export default function CategoryPage() {
    const CategoryMobile = dynamic(() => import('./CategoryMobile'))
    const HeaderMobileMinimal = dynamic(
        () =>
            import(
                '@/components/headers/HeaderMobileMinimal/HeaderMobileMinimal'
            )
    )
    return (
        <Suspense>
            <HeaderMobileMinimal />
            <CategoryMobile />
        </Suspense>
    )
}
