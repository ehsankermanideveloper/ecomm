'use client'
import React from 'react'
import { SwiperSlide } from 'swiper/react'
import dataFake from './data'
import ContainerPrimary from '@/components/containers/primary'
import Carousel from '@/components/carousels/carousel'
import CardProduct from '@/components/cards/product'
import { Link } from '@/navigation'
import { cn } from '@/lib/utils'

type Product = {
    productId: string
    slug: string
    gallery: { url: string }[]
    colorOptions?: string[]
    title: string
    currency?: string
    price: number
    discount?: number
    review?: number
}

type Props = {
    title: string
    subTitle?: string
    data?: Product[]
    className?: string
}

export default function CarouselProducts({
    title,
    subTitle,
    data,
    className,
}: Props) {
    const dataCarousel = data?.length ? data : dataFake

    // Utility function to generate IDs
    const generateId = (base: string) =>
        base.toLocaleLowerCase().split(' ').join('-')

    // Define navigation IDs based on title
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
                        slidesPerView: 1.8,
                        spaceBetween: 12,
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
                        slidesPerView: 4.5,
                        spaceBetween: 30,
                    },
                }}
            >
                {dataCarousel?.map((product, index) => (
                    <SwiperSlide key={`product-${index}`}>
                        <Link
                            href={`/product/${product.productId}/${product.slug}`}
                        >
                            <CardProduct
                                image={
                                    product.gallery
                                        ? product.gallery[0]?.url
                                        : ''
                                }
                                colors={product.colorOptions}
                                title={product.title}
                                currency={product.currency ?? '$'}
                                price={product.price}
                                discount={product.discount}
                                review={product.review}
                            />
                        </Link>
                    </SwiperSlide>
                ))}
            </Carousel>
        </ContainerPrimary>
    )
}
