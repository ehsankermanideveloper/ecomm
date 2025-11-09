'use client'
import CardProduct from '@/components/cards/product'
import Carousel from '@/components/carousels/carousel'
import ContainerPrimary from '@/components/containers/primary'
import { cn } from '@/lib/utils'
import { ProductPLP } from '@/queries/productList/getProductList'
import { WidgetsType } from '@/queries/widgets/getWidgetsData'
import { ReactNode } from 'react'
import { SwiperSlide } from 'swiper/react'
import { SwiperOptions } from 'swiper/types'
import DiscountCountdown from './DiscountCountdown'

type Props = WidgetsType<ProductPLP> & {
    className?: string
    classNameCarousel?: string
    subTitle?: string
    discountTime?: string
    responsive?: NonNullable<SwiperOptions['breakpoints']>
    children?: ReactNode
    icon?: ReactNode
    isBanner?: boolean
    src?: string
}

export default function CarouselProducts({
    title,
    subTitle,
    data,
    viewAll,
    className,
    classNameCarousel,
    discountTime, // 2025-12-31T23:59:59Z
    responsive,
    children,
    icon,
    isBanner,
    src,
}: Props) {
    if (data?.length === 0) return null

    const random = Math.random().toString(36).substring(2, 9)

    const Title = () =>
        discountTime && (
            <div className="flex items-center gap-4">
                <h2 className="text-base font-bold capitalize leading-tight lg:text-2xl">
                    {title}
                </h2>
                <DiscountCountdown
                    endDate={discountTime}
                    onExpire={() => console.log('expired')}
                    showDays={false}
                    persianDigits={false}
                    classNameBadge="bg-warning-300"
                />
            </div>
        )

    const defaultResponsive: NonNullable<SwiperOptions['breakpoints']> =
        isBanner
            ? {
                  320: {
                      slidesPerView: 2.3,
                      spaceBetween: 16,
                  },
                  992: {
                      slidesPerView: 2,
                      spaceBetween: 24,
                  },
              }
            : {
                  320: {
                      slidesPerView: 2.3,
                      spaceBetween: 8,
                  },
                  420: {
                      slidesPerView: 2.5,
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
              }
    return (
        <ContainerPrimary>
            <Carousel
                title={discountTime ? <Title /> : title}
                icon={icon}
                subTitle={subTitle}
                nextID={`nextId-${random}`}
                prevID={`prevId-${random}`}
                responsive={responsive ?? defaultResponsive}
                url={viewAll?.exist ? viewAll?.url : ''}
                className={cn('items-stretch', className)}
                src={src}
                isBanner={isBanner}
            >
                {children ??
                    data?.map((product) => (
                        <SwiperSlide key={product?.productId}>
                            {/* <ProductItem product={product} className="h-full" /> */}
                            <CardProduct {...product} version="v1.1" />
                        </SwiperSlide>
                    ))}
            </Carousel>
        </ContainerPrimary>
    )
}
