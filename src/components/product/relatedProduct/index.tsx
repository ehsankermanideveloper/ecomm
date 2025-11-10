'use client'

import ContainerPrimary from '@/components/containers/primary'
import useProductRelated from '@/queries/product/useProductRelated'
import { useTranslations } from 'next-intl'
import dynamic from 'next/dynamic'
import { useParams } from 'next/navigation'
import { type FC, memo, useMemo } from 'react'

interface RelatedProductProps {
    categorySlug?: string
    productId?: string
}

const CarouselProducts = dynamic(
    () => import('@/components/carousels/products'),
    { ssr: false }
)

const RelatedProduct: FC<RelatedProductProps> = ({
    categorySlug,
    productId,
}) => {
    const { locale } = useParams()
    const translateProduct = useTranslations()

    const { data } = useProductRelated({
        locale: locale as string,
        categorySlug,
        productId,
    })

    console.log(data)

    const title = useMemo(
        () => translateProduct('products-related'),
        [translateProduct]
    )

    const subtitle = useMemo(
        () => translateProduct('related-product-subtitle'),
        [translateProduct]
    )

    if (!data?.result?.length) {
        return null
    }

    return (
        <ContainerPrimary className="px-0">
            <CarouselProducts
                title={title}
                subTitle={subtitle}
                data={data?.result}
                viewAll={{
                    exist: true,
                    url: `/search/${categorySlug}`,
                }}
            />
        </ContainerPrimary>
    )
}

export default memo(
    RelatedProduct,
    (prev, next) =>
        prev.categorySlug === next.categorySlug &&
        prev.productId === next.productId
)
