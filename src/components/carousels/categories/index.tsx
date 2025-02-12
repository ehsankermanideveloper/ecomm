'use client'
import Carousel from '@/components/carousels/carousel'
import ContainerPrimary from '@/components/containers/primary'
import useWidgets from '@/queries/widgets/useWidgets'
import { SwiperSlide } from 'swiper/react'
import Card from './card'
import { Link } from '@/navigation'

export default function CarouselCategories() {
    const { data } = useWidgets()

    const categories = data?.productCategoryWidget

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
                    const image =
                        category?.image?.link ||
                        '/defaultImages/No_image_available.svg'
                    const title = category?.name

                    return (
                        <SwiperSlide key={slug}>
                            {slug && (
                                <Link
                                    //@ts-ignore
                                    href={`/search/${slug}`}
                                    className="flex flex-col items-center gap-4"
                                >
                                    <Card {...{ image, title }} />
                                </Link>
                            )}
                        </SwiperSlide>
                    )
                })}
            </Carousel>
        </ContainerPrimary>
    )
}
