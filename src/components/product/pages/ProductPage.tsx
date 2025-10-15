'use client'
import useResponsive from '@/lib/useResponsive'
import useProductData, {
    GetProductBySlugResult,
} from '@/queries/product/useProductData'
import { useParams } from 'next/navigation'
import { useEffect } from 'react'
import ProductPageDesktop from './desktop'
import ProductPageMobile from './mobile'
u

export default function ProductPage({
    product,
}: {
    product?: GetProductBySlugResult
}) {
    const { slug } = useParams()
    const { clearSelectedOptions } = useProductData()
    const { isDesktop } = useResponsive()

    useEffect(() => {
        clearSelectedOptions()
    }, [slug])

    if (isDesktop) return <ProductPageDesktop productSSR={product} />
    return <ProductPageMobile productSSR={product} />
}
