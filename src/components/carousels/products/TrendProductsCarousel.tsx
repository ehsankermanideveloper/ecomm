'use client'

import Carousel from '@/components/carousels/carousel'
import ContainerPrimary from '@/components/containers/primary'
import TrendProductItem from '@/components/productList/products/TrendProductItem'
import { cn } from '@/lib/utils'
import { ProductPLP } from '@/queries/productList/getProductList'
import { WidgetsType } from '@/queries/widgets/getWidgetsData'
import { SwiperSlide } from 'swiper/react'

type Props = WidgetsType<ProductPLP> & {
    className?: string
    subTitle?: string
    titleId?: string
}

export default function TrendProductsCarousel({
    title,
    subTitle,
    data,
    viewAll,
    className,
    titleId,
}: Props) {
    if (data?.length === 0) return null

    const generateId = (base: string) =>
        base.toLocaleLowerCase().split(' ').join('-')

    const name = generateId(title ?? 'carousel')
    const nextID = `${name}-nextId`
    const prevID = `${name}-prevId`

    return (
        <ContainerPrimary className={cn('', className)}>
            <Carousel
                title={
                    title ? (
                        <h2
                            id={titleId}
                            className="text-base font-bold capitalize leading-tight lg:text-2xl"
                        >
                            {title}
                        </h2>
                    ) : undefined
                }
                subTitle={subTitle}
                nextID={nextID}
                prevID={prevID}
                responsive={{
                    320: {
                        slidesPerView: 1.5,
                        spaceBetween: 8,
                    },
                    420: {
                        slidesPerView: 2,
                        spaceBetween: 8,
                    },
                    768: {
                        slidesPerView: 2.8,
                        spaceBetween: 12,
                    },
                    992: {
                        slidesPerView: 3.5,
                        spaceBetween: 16,
                    },
                    1024: {
                        slidesPerView: 4,
                        spaceBetween: 24,
                    },
                    1280: {
                        slidesPerView: 4.5,
                        spaceBetween: 30,
                    },
                }}
                url={viewAll?.exist ? viewAll?.url : ''}
            >
                {data?.map((product) => (
                    <SwiperSlide key={product?.productId}>
                        <TrendProductItem product={product} />
                    </SwiperSlide>
                ))}
            </Carousel>
        </ContainerPrimary>
    )
}
