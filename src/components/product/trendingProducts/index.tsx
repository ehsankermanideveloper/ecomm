'use client'

import ContainerPrimary from '@/components/containers/primary'
import useProductTrending from '@/queries/product/useProductTrending'
import { useTranslations } from 'next-intl'
import dynamic from 'next/dynamic'
import { useParams } from 'next/navigation'
import { type FC, memo, useMemo } from 'react'

interface ITrendingProductProps {
    categorySlug?: string
    categoryId?: string
}

const TrendCarouselProducts = dynamic(
    () => import('@/components/carousels/products/TrendProductsCarousel'),
    { ssr: false }
)

const TrendingProducts: FC<ITrendingProductProps> = ({
    categorySlug,
    categoryId,
}) => {
    const { locale } = useParams()
    const translateProduct = useTranslations()

    const { data } = useProductTrending({
        locale: locale as string,
        categoryId,
    })

    const title = useMemo(
        () => translateProduct('products-trending'),
        [translateProduct]
    )

    if (!data?.result?.length) {
        return null
    }

    return (
        <ContainerPrimary className="px-0">
            <TrendCarouselProducts
                title={title}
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
    TrendingProducts,
    (prev, next) =>
        prev.categorySlug === next.categorySlug &&
        prev.categoryId === next.categoryId
)
