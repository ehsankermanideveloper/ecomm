'use client'
import React from 'react'
import { SwiperSlide } from 'swiper/react'
import dataFake from './data'
import ContainerPrimary from '@/components/containers/primary'
import Carousel from '@/components/carousels/carousel'
import CardProduct from '@/components/cards/product'
import { Link } from '@/navigation'

type Props = {
    title:string
    subTitle?:string
    data?:any
}

export default function CarouselProducts({title,subTitle,data}: Props) {
    const dataCarousel = data?.length ? data : dataFake

    const name = (title??'carousel').toLocaleLowerCase().split(' ').join('-')
    return (
        <ContainerPrimary className="mt-10 lg:mt-20">
            <Carousel
                title={title}
                subTitle={subTitle}
                nextID={`${name}-nextId`}
                prevID={`${name}-prevId`}
                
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
                {dataCarousel?.map((product) => {
                    const id = product?.id
                    const slug = product?.slug

                    return (
                        <SwiperSlide key={id}>
                            <Link href={slug??''}>
                                <CardProduct {...product} />
                            </Link>
                        </SwiperSlide>
                    )
                })}
            </Carousel>
        </ContainerPrimary>
    )
}
