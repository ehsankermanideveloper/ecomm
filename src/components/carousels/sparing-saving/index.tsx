'use client'
import React from 'react'
import { SwiperSlide } from 'swiper/react'
import data from './data'
import Card from './card'
import { useParams } from 'next/navigation'
import Carousel from '@/components/carousels/carousel'
import ContainerPrimary from '@/components/containers/primary'
import useWidgets from '@/queries/widgets/useWidgets'
import { Link } from '@/navigation'
import CardProduct from '@/components/cards/product'

export default function CarouselSparingSaving() {
    const { locale } = useParams()

    const { result } = useWidgets()

    const products = result?.length ? result[3] : []
    const title = products?.title
    const id = title?.split(' ').join('-')

    return (
        <ContainerPrimary className="mt-10 lg:mt-20">
            <Carousel
                url="#"
                title={title}
                nextID={`${id}-next`}
                prevID={`${id}-prev`}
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
                {products?.data?.map((product) => {
                    const id = product?.productId
                    const slug = product?.slug
                    const image = product?.gallery[0]?.url
                    const colors = product?.colorOptions
                    const title = product?.title
                    const currency = product?.currency ?? '$'
                    const price = product?.price
                    const discount = product?.discount
                    const review = product?.review
                    return (
                        <SwiperSlide key={id}>
                            <Link href={`/product/${id}/${slug}`}>
                                <CardProduct
                                    {...{
                                        id,
                                        slug,
                                        image,
                                        colors,
                                        title,
                                        currency,
                                        price,
                                        discount,
                                        review,
                                    }}
                                />
                            </Link>
                        </SwiperSlide>
                    )
                })}
            </Carousel>
        </ContainerPrimary>
    )
}
