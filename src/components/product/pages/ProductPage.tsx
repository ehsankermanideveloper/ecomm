'use client'
import useResponsive from '@/lib/useResponsive'
import React from 'react'
import ProductPageDesktop from './desktop'
import ProductPageMobile from './mobile'
import useProductData, {
    GetProductBySlugResult,
} from '@/queries/product/useProductData'
import ProductPageSkeleton from './desktop/ProductPageSkeleton'

export default function ProductPage({
    product,
}: {
    product?: GetProductBySlugResult
}) {
    const { isLoading } = useProductData()

    const { isDesktop } = useResponsive()
    if (isLoading) return <ProductPageSkeleton />
    if (isDesktop) return <ProductPageDesktop product={product} />
    return <ProductPageMobile product={product} />
}
