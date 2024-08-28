'use client'
import Carousel from '@/components/carousels/carousel'
import ContainerPrimary from '@/components/containers/primary'
import { SwiperSlide } from 'swiper/react'
import Card, { CardProps } from './card'
import { cn } from '@/lib/utils'
export * from './data'

export type TopCarouselProps = {
    items: CardProps[]
    className?: string
}

export default function TopCarousel({ items, className }: TopCarouselProps) {
    return (
        <ContainerPrimary className={cn('relative opacity-30', className)}>
            <Carousel
                nextID="carousel-cats-nextID"
                prevID="carousel-cats-prevID"
                responsive={{
                    320: {
                        slidesPerView: 3.5,
                        spaceBetween: 20,
                    },
                    1000: {
                        slidesPerView: 7.5,
                        spaceBetween: 32,
                    },
                }}
            >
                {items.map((item, index) => (
                    <SwiperSlide key={`carousel-category-${index}`}>
                        <Card {...item} />
                    </SwiperSlide>
                ))}
            </Carousel>
        </ContainerPrimary>
    )
}
