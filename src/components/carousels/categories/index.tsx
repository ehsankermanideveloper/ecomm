'use client'
import Carousel from '@/components/carousels/carousel'
import ContainerPrimary from '@/components/containers/primary'
import { Link } from '@/navigation'
import { WidgetsDataType } from '@/queries/widgets/getWidgetsData'
import { SwiperSlide } from 'swiper/react'
import Card from './card'
import { cn } from '@/lib/utils'
import Title from '@/components/homePageWidgets/Title'

export default function CarouselCategories({
    data,
    className,
    title,
}: {
    data: WidgetsDataType['productCategoryWidget']
    className?: string
    title?: string
}) {
    if (data?.data?.length === 0) return null

    
    return (
        <ContainerPrimary className={cn('relative', className)}>
            {title && <Title className='justify-center' title={title} />}
            <Carousel
                nextID="carousel-cats-nextID"
                prevID="carousel-cats-prevID"
                responsive={{
                    320: {
                        slidesPerView: 3.5,
                        spaceBetween: 20,
                    },
                     760: {
                        slidesPerView: 5.5,
                        spaceBetween: 20,
                    },
                    1024: {
                        slidesPerView: 7.5,
                        spaceBetween: 20,
                    },
                }}
            >
                {data?.data?.map((category: any) => {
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
