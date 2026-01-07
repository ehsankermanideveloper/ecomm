'use client'
import Carousel from '@/components/carousels/carousel'
import ContainerPrimary from '@/components/containers/primary'
import Title from '@/components/homePageWidgets/Title'
import useIdGen from '@/hooks/useIdGen'
import { cn } from '@/lib/utils'
import { Link } from '@/navigation'
import { WidgetsDataType } from '@/queries/widgets/getWidgetsData'
import { SwiperSlide } from 'swiper/react'
import Card from './card'

export default function CarouselCategories({
    data,
    className,
    title,
  
}: {
    data: WidgetsDataType['productCategoryWidget']
    className?: string
    title?: string
   
}) {
    const id = useIdGen()

    if (data?.data?.length === 0) return null

    

    return (
        <ContainerPrimary className={cn('relative', className)}>
            {title && <Title title={title} />}
            <Carousel
               
                nextID={'next-' + id}
                prevID={'prev-' + id}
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
                 unmountClassName='[&_.swiper-slide]:w-[157.6px] ltr:[&_.swiper-slide]:mr-5 rtl:[&_.swiper-slide]:ml-5'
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
                                    href={{
                                        pathname: `/search/[slug]`,
                                        params: { slug },
                                    }}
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
