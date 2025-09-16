'use client'
import useResponsive from '@/lib/useResponsive'
import useProductData, {
    GetProductBySlugResult,
} from '@/queries/product/useProductData'
import { useParams } from 'next/navigation'
import { useEffect } from 'react'
import ProductPageDesktop from './desktop'
import ProductPageSkeleton from './desktop/ProductPageSkeleton'
import ProductPageMobile from './mobile'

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
    console.log(product)
    if (isLoading && !isDesktop) return <ProductPageSkeleton />
    if (isDesktop) return <ProductPageDesktop productSSR={product} />
    return <ProductPageMobile />
}
