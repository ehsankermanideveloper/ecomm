'use client'
import React from 'react'
import { SwiperSlide } from 'swiper/react'
import dataFake from './data'
import ContainerPrimary from '@/components/containers/primary'
import Carousel from '@/components/carousels/carousel'
import { type CardProduct as Product } from '@/components/cards/product/type'
import CardProduct from '@/components/cards/product'
import { Link } from '@/navigation'

export default function CarouselProducts(props: any) {
    const data = props?.length ? props : dataFake
    return (
        <ContainerPrimary className="mt-10 lg:mt-20">
            <Carousel
                title="Similar items you might like"
                subTitle="Based on what customers bought"
                nextID="similar-products-nextID"
                prevID="similar-products-prevID"
                responsive={{
                    320: {
                        slidesPerView: 1.8,
                        spaceBetween: 12,
                    },
                    1024: {
                        slidesPerView: 4.5,
                        spaceBetween: 30,
                    },
                }}
            >
                {data?.map((product: Product, index: number) => (
                    <SwiperSlide key={`similar-product-slide-${index}`}>
                        <Link href={''}>
                            <CardProduct {...product} />
                        </Link>
                    </SwiperSlide>
                ))}
            </Carousel>
        </ContainerPrimary>
    )
}
