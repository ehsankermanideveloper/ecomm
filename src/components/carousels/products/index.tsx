'use client'

import Carousel from '@/components/carousels/carousel'
import ContainerPrimary from '@/components/containers/primary'
import ProductItem from '@/components/productList/products/ProductItem'
import { cn } from '@/lib/utils'
import { Link } from '@/navigation'
import { ProductPLP } from '@/queries/productList/getProductList'
import { WidgetsType } from '@/queries/widgets/getWidgetsData'
import { SwiperSlide } from 'swiper/react'

type Props = WidgetsType & {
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
                        slidesPerView: 1.3,
                        spaceBetween: 8,
                    },
                    420: {
                        slidesPerView: 1.5,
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
                {data?.map((product, index) => (
                    <SwiperSlide key={`product-${index}`}>
                        <Link
                            // @ts-expect-error
                            href={`/product/${product?.productId}/${product?.slug}`}
                        >
                            <ProductItem product={product} />
                            {/* <CardProduct {...product} /> */}
                        </Link>
                    </SwiperSlide>
                ))}
            </Carousel>
        </ContainerPrimary>
    )
}
