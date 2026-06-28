'use client'
import Carousel from '@/components/carousels/carousel'
import ContainerPrimary from '@/components/containers/primary'
import { WidgetsType } from '@/queries/widgets/getWidgetsData'
import { SwiperSlide } from 'swiper/react'
import Card from './card'
import { nanoid } from 'nanoid'

type CategoryType = {
    id?: string
    name?: string
    slug?: string
    description: string
    type?: 'GROUP' | 'PRODUCT'
    image?: {
        id: string
        link: string
        alt?: string
    }
    icon?: {
        id: string
        link: string
    }
    href?: string
}

export type CarouselCategoriesGroupTypeData = {
    category: CategoryType
    children?: CategoryType[]
}

type Props = WidgetsType<CarouselCategoriesGroupTypeData> & {
    className?: string
    subTitle?: string
}

export default function CarouselCategoriesGroup({
    viewAll,
    description,
    title,
    data,
}: Props) {
    const id = nanoid()
    return (
        <ContainerPrimary className="relative">
            <Carousel
                nextID={`nextID-${id}`}
                prevID={`prevID-${id}`}
                responsive={{
                    320: {
                        slidesPerView: 1.3,
                        spaceBetween: 12,
                    },
                    992: {
                        slidesPerView: 4,
                        spaceBetween: 24,
                    },
                }}
                title={title}
                subTitle={description}
                url={viewAll?.url}
                unmountClassName="[&_.swiper-slide]:w-[310px] rtl:[&_.swiper-slide]:ml-6 ltr:[&_.swiper-slide]:mr-6"
            >
                {data?.map((item) => (
                    <SwiperSlide key={item?.category?.id} className="!h-auto">
                        <Card {...item} />
                    </SwiperSlide>
                ))}
            </Carousel>
        </ContainerPrimary>
    )
}
