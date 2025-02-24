import ProductPage from '@/components/product/pages/desktop'
import ProductPageMobile from '@/components/product/pages/mobile'
import type { ProductResult } from '@/components/product/type'
import { Response } from '@/queries/types'
import React from 'react'

const apiBase = process.env.NEXT_PUBLIC_API_URL

export async function generateStaticParams() {
    const res = await fetch(`${apiBase}/market/cache`).then((r) => r.json())

    return res?.result?.map((product: { slug: string; productId: string }) => ({
        slug: [product.slug, product.productId],
    }))
}

async function getProductData(
    slug: string[]
): Promise<Response<ProductResult>> {
    const res = await fetch(`${apiBase}/market/product/${slug[0]}/${slug[1]}`, {
        next: { revalidate: 60 * 10 },
    })
    return res.json()
}

export default async function ProductPageComponent({
    params,
}: {
    params: { slug: string[] }
}) {
    const product = await getProductData(params.slug)

    if (!product?.result) {
        return <div>Product not found</div>
    }

    return (
        <>
            <div className="hidden lg:block">
                <ProductPage product={product.result} />
            </div>
            <div className="lg:hidden">
                <ProductPageMobile  product={product.result} />
            </div>
        </>
    )
}
