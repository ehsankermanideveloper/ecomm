'use client'
import Carousel from '@/components/carousels/carousel'
import ContainerPrimary from '@/components/containers/primary'
import useWidgets from '@/queries/widgets/useWidgets'
import { SwiperSlide } from 'swiper/react'
import Card from './card'
import { Link } from '@/navigation'

export default function CarouselCategories() {
    const { result } = useWidgets()

    const categories = result?.length ? result[2] : null

    return (
        <ContainerPrimary className="relative mt-10 lg:mt-20">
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
                        spaceBetween: 20,
                    },
                }}
            >
                {categories?.data?.map((category: any) => {
                    const slug = category?.slug
                    const image = category?.galleries[0]?.file.link
                    const title = category?.name

                    return (
                        <SwiperSlide key={slug}>
                            <Link
                                href={`/search/${slug}`}
                                className="flex flex-col items-center gap-4"
                            >
                                <Card {...{ image, title }} />
                            </Link>
                        </SwiperSlide>
                    )
                })}
            </Carousel>
        </ContainerPrimary>
    )
}
