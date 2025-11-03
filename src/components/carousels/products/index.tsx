'use client'
import CardProduct from '@/components/cards/product'
import Carousel from '@/components/carousels/carousel'
import ContainerPrimary from '@/components/containers/primary'
import ProductItem from '@/components/productList/products/ProductItem'
import { cn } from '@/lib/utils'
import { ProductPLP } from '@/queries/productList/getProductList'
import { WidgetsType } from '@/queries/widgets/getWidgetsData'
import { SwiperSlide } from 'swiper/react'

type Props = WidgetsType<ProductPLP> & {
    className?: string
    subTitle?: string
}

export default function CarouselProducts({
    title,
    subTitle,
    data,
    viewAll,
    className,
}: Props) {
    if (data?.length === 0) return null

    const generateId = (base: string) =>
        base.toLocaleLowerCase().split(' ').join('-')

    const name = generateId(title ?? 'carousel')
    const nextID = `${name}-nextId`
    const prevID = `${name}-prevId`

    return (
        <ContainerPrimary className={cn('mt-10 lg:mt-20', className)}>
            <Carousel
                title={title}
                subTitle={subTitle}
                nextID={nextID}
                prevID={prevID}
                responsive={{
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
                }}
                url={viewAll?.exist ? viewAll?.url : ''}
            >
                {data?.map((product) => (
                    <SwiperSlide key={product?.productId}>
                        {/* <ProductItem product={product} className="h-full" /> */}
                        <CardProduct {...product} version="v1.1" />
                    </SwiperSlide>
                ))}
            </Carousel>
        </ContainerPrimary>
    )
}
