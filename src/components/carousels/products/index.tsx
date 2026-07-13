'use client'
import CardProduct from '@/components/cards/product'
import Carousel from '@/components/carousels/carousel'
import ContainerPrimary from '@/components/containers/primary'

import ProductDetailsItem from '@/components/productList/products/ProductDetailsItem'
import useResponsive from '@/lib/useResponsive'
import { cn } from '@/lib/utils'
import { ProductPLP } from '@/queries/productList/getProductList'
import { BannerData, WidgetsType } from '@/queries/widgets/getWidgetsData'
import { ReactNode, useId, useMemo, type ComponentProps } from 'react'
import { SwiperSlide } from 'swiper/react'
import { SwiperOptions } from 'swiper/types'
import DiscountCountdown from './DiscountCountdown'

type Props = WidgetsType<ProductPLP> & {
    className?: string
    unmountClassName?: string
    subTitle?: string
    discountTime?: string
    responsive?: NonNullable<SwiperOptions['breakpoints']>
    children?: ReactNode
    icon?: ReactNode
    banner?: BannerData
    loading?: boolean
    skeletonCount?: number
    countdownProps?: Partial<
        Omit<ComponentProps<typeof DiscountCountdown>, 'endDate'>
    >
    style?: '1' | '2'
    titleId?: string
}

export default function CarouselProducts({
    title,
    subTitle,
    data,
    viewAll,
    className,
    unmountClassName,
    discountTime, // 2025-12-31T23:59:59Z
    responsive,
    children,
    icon,
    banner,
    countdownProps,
    style = '1',
    titleId,
}: Props) {
    const id = useId().replaceAll(':', '')
    const { isDesktop } = useResponsive()

    const titleNode = useMemo(() => {
        // if (!discountTime) return title
        const dcDefaults: Partial<
            Omit<ComponentProps<typeof DiscountCountdown>, 'endDate'>
        > = {
            showDays: false,
            persianDigits: false,
            classNameBadge: 'bg-warning-300',
        }
        const dc = { ...dcDefaults, ...(countdownProps || {}) }
        return (
            <div className="flex items-center gap-4">
                {title && (
                    <h2
                        id={titleId}
                        className="text-base font-bold capitalize leading-tight lg:text-2xl"
                    >
                        {title}
                    </h2>
                )}

                {discountTime && (
                    <DiscountCountdown endDate={discountTime} {...dc} />
                )}
            </div>
        )
    }, [discountTime, title, countdownProps, titleId])

    const defaultResponsive: NonNullable<SwiperOptions['breakpoints']> = banner
        ? {
              320: {
                  slidesPerView: 1.5,
                  spaceBetween: 16,
              },
              992: {
                  slidesPerView: 2,
                  spaceBetween: 24,
              },
          }
        : {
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
          }

    return (
        <ContainerPrimary className={cn('', className)}>
            <Carousel
                title={titleNode}
                icon={icon}
                subTitle={subTitle}
                nextID={`nextId-${id}`}
                prevID={`prevId-${id}`}
                responsive={responsive ?? defaultResponsive}
                url={viewAll?.exist ? viewAll?.url : ''}
                banner={isDesktop ? banner : undefined}
                unmountClassName={unmountClassName}
            >
                {children ??
                    data?.map((product) => (
                        <SwiperSlide
                            key={product?.productId}
                            className="!h-auto space-y-4"
                        >
                            {style === '1' && (
                                <CardProduct {...product} version="v1.1" />
                            )}

                            {style === '2' && (
                                <ProductDetailsItem product={product} />
                            )}
                        </SwiperSlide>
                    ))}
            </Carousel>
        </ContainerPrimary>
    )
}
