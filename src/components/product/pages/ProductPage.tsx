'use client'
import useResponsive from '@/lib/useResponsive'
import React, { useEffect } from 'react'
import ProductPageDesktop from './desktop'
import ProductPageMobile from './mobile'
import useProductData, {
    GetProductBySlugResult,
} from '@/queries/product/useProductData'
import ProductPageSkeleton from './desktop/ProductPageSkeleton'
import { useParams } from 'next/navigation'

export default function ProductPage({
    product,
}: {
    product?: GetProductBySlugResult
}) {
    const { slug } = useParams()
    const { isLoading, clearSelectedOptions } = useProductData()
    const { isDesktop } = useResponsive()

    useEffect(() => {
        clearSelectedOptions()
    }, [slug])

    if (isLoading) return <ProductPageSkeleton />
    if (isDesktop) return <ProductPageDesktop />
    return <ProductPageMobile />
}
