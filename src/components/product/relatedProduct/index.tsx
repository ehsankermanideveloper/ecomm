'use client'
import ContainerPrimary from '@/components/containers/primary'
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
    const { slug, locale } = useParams()
    const translateProduct = useTranslations()

    const { data } = useProductRelated({
        locale: locale as string,
        categorySlug,
        productId: slug[0],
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
