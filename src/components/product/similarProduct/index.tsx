'use client'

import ContainerPrimary from '@/components/containers/primary'
import useResponsive from '@/lib/useResponsive'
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

const SimilarProduct: FC<RelatedProductProps> = ({
    categorySlug,
    productId,
}) => {
    const { isDesktop } = useResponsive()
    const { locale } = useParams()
    const translateProduct = useTranslations()

    const { data } = useProductRelated({
        locale: locale as string,
        categorySlug,
        productId,
        onlySimilar: true,
    })

    const title = useMemo(
        () => translateProduct('products-related'),
        [translateProduct]
    )

    const subtitle = useMemo(
        () => translateProduct('related-product-subtitle'),
        [translateProduct]
    )

    if ((data?.result?.data?.length ?? 0) < 2) {
        return null
    }

    return (
        <ContainerPrimary className="px-0">
            <CarouselProducts
                isMobile={isDesktop}
                title={data?.result?.title}
                subTitle={data?.result?.description}
                data={data?.result?.data}
                viewAll={{
                    exist: true,
                    url:
                        data?.result?.viewAll?.url || `/search/${categorySlug}`,
                }}
                style="2"
            />
        </ContainerPrimary>
    )
}

export default memo(
    SimilarProduct,
    (prev, next) =>
        prev.categorySlug === next.categorySlug &&
        prev.productId === next.productId
)
