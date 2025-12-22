'use client'

import ContainerPrimary from '@/components/containers/primary'
import useResponsive from '@/lib/useResponsive'
import useProductLastViewed from '@/queries/product/useProductLastViewed'
import { useTranslations } from 'next-intl'
import dynamic from 'next/dynamic'
import { useParams } from 'next/navigation'
import { type FC, memo, useMemo } from 'react'

interface ILastViewedProductProps {
    categorySlug?: string
}

const CarouselProducts = dynamic(
    () => import('@/components/carousels/products'),
    { ssr: false }
)

const LastViewedProducts: FC<ILastViewedProductProps> = ({ categorySlug }) => {
    const { isDesktop } = useResponsive()

    const { locale } = useParams()
    const translateProduct = useTranslations()

    const { data } = useProductLastViewed({
        locale: locale as string,
    })

    const title = useMemo(
        () => translateProduct('products-last-viewed'),
        [translateProduct]
    )

    const subtitle = useMemo(
        () => translateProduct('last-viewed-product-subtitle'),
        [translateProduct]
    )

    if ((data?.result?.data?.length ?? 0) === 0) {
        return null
    }

    return (
        <ContainerPrimary className="px-0">
            <CarouselProducts
                isMobile={!isDesktop}
                title={data?.result?.title}
                subTitle={data?.result?.description}
                data={data?.result?.data}
                viewAll={{
                    exist: true,
                    url:
                        data?.result?.viewAll?.url || `/search/${categorySlug}`,
                }}
            />
        </ContainerPrimary>
    )
}

export default memo(
    LastViewedProducts,
    (prev, next) => prev.categorySlug === next.categorySlug
)
