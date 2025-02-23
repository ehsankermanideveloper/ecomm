import ProductPageSkeleton from '@/components/product/pages/desktop/ProductPageSkeleton'
import ProductPageMobile from '@/components/product/pages/mobile'
import type { ProductResult } from '@/components/product/type'
import { Response } from '@/queries/types'
import React, { Suspense } from 'react'

const apiBase = process.env.NEXT_PUBLIC_API_URL

export async function generateStaticParams() {
    const res = await fetch(`${apiBase}/market/cache`).then((r) => r.json())

    return await res?.result?.map(
        (product: { slug: string; productId: string }) => ({
            slug: [product?.slug, product?.productId],
        })
    )
}

async function productSlugId(slug: string[]): Promise<Response<ProductResult>> {
    return await fetch(`${apiBase}/market/product/${slug[1]}/${slug[0]}`).then(
        (r) => r.json()
    )
}

export default async function Product({
    params,
}: {
    params: { slug: string[] }
}) {
    const ProductPage = React.lazy(
        () => import('@/components/product/pages/desktop')
    )
    const product = await productSlugId(params?.slug)

    return (
        <Suspense fallback={<ProductPageSkeleton />}>
            <div className="hidden lg:block">
                <ProductPage product={product?.result} />
            </div>
            <div className="lg:hidden">
                <ProductPageMobile />
            </div>
        </Suspense>
    )
}
