'use client'
import useResponsive from '@/lib/useResponsive'
import React from 'react'
import ProductPageDesktop from './desktop'
import ProductPageMobile from './mobile'
import { GetProductBySlugResult } from '@/queries/product/useProductData'

export default function ProductPage({
    product,
}: {
    product?: GetProductBySlugResult
}) {
    const { isDesktop } = useResponsive()
    if (isDesktop) return <ProductPageDesktop product={product} />
    return <ProductPageMobile product={product} />
}
