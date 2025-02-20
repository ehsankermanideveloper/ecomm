'use client'
import { SkeletonCard } from '@/components/loading/skeleton'
import ProductPageSkeleton from '@/components/product/pages/desktop/ProductPageSkeleton'
import ProductPageMobile from '@/components/product/pages/mobile'
import React, { Suspense } from 'react'

// const apiBase = process.env.NEXT_PUBLIC_API_URL

// export async function generateStaticParams() {
//     const res = await fetch(`${apiBase}/market/cache`).then((r) => r.json())

//     return await res?.result?.map((product: DataResultType) => ({
//         slug: [product?.slug, product?.productId],
//     }))
// }

export default function Product() {
    const ProductPage = React.lazy(
        () => import('@/components/product/pages/desktop')
    )

    return (
        <Suspense fallback={<ProductPageSkeleton/>}>
            <div className="hidden lg:block">
                <ProductPage />
            </div>
            <div className="lg:hidden">
                <ProductPageMobile />
            </div>
        </Suspense>
    )
}
