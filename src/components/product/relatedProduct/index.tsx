'use client'
import ContainerPrimary from '@/components/containers/primary'
import useProductData from '@/queries/product/useProductData'
import useProductRelated from '@/queries/product/useProductRelated'
import { useTranslations } from 'next-intl'
import dynamic from 'next/dynamic'
import { useParams } from 'next/navigation'
import { Suspense, type FC } from 'react'

interface RelatedProductProps {
    categorySlug?: string
}

const RelatedProduct: FC<RelatedProductProps> = ({ categorySlug }) => {
    const CarouselProducts = dynamic(
        () => import('@/components/carousels/products')
    )
    const { locale } = useParams()
    const translateProduct = useTranslations()
    const { product } = useProductData()

    const { data } = useProductRelated({
        locale: locale as string,
        categorySlug,
        productId: product?.id,
    })

    return (
        <ContainerPrimary className="pb-10">
            <Suspense>
                <CarouselProducts
                    title={translateProduct('products-related')}
                    data={data?.result}
                />
            </Suspense>
        </ContainerPrimary>
    )
}
export default RelatedProduct
