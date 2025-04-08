'use client'
import CarouselProducts from '@/components/carousels/products'
import ContainerPrimary from '@/components/containers/primary'
import useProductRelated from '@/queries/product/useProductRelated'
import { useTranslations } from 'next-intl'
import { useParams } from 'next/navigation'
import type { FC } from 'react'

interface RelatedProductProps {
    categorySlug?: string
}

const RelatedProduct: FC<RelatedProductProps> = ({ categorySlug }) => {
    const { slug, locale } = useParams()
    const translateProduct = useTranslations()
    const { data } = useProductRelated({
        locale: locale as string,
        categorySlug,
        productId: slug[0],
    })

    return (
        <ContainerPrimary className="pb-10">
            <CarouselProducts
                title={translateProduct('products-related')}
                data={data?.result}
            />
        </ContainerPrimary>
    )
}
export default RelatedProduct
