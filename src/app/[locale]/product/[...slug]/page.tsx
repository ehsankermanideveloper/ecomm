'use client'
import ProductPageMobile from '@/components/product/pages/mobile'
import React, { Suspense } from 'react'

const apiBase = process.env.NEXT_PUBLIC_API_URL

type DataResultType = {
    productId: string
    categoryId: string
    brandId: string
    storeId: string
    title: string
    name: string
    slug: string
    uniqueSlug: string
    amount: number
    price: number
    priceUpdatedAt: string
    keywords: string
    instanceKey: string
    sku: string
    description: { html: string }
    status: number
    salesCount: number
    currencyId: string
}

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
        <>
            <div className="hidden lg:block">
                <Suspense>
                    <ProductPage />
                </Suspense>
            </div>
            <div className="lg:hidden">
                <ProductPageMobile />
            </div>
        </>
    )
}
