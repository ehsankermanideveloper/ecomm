'use client'
import Carousel from '@/components/carousels/carousel'
import ContainerPrimary from '@/components/containers/primary'
import { WidgetsType } from '@/queries/widgets/getWidgetsData'
import { useId } from 'react'
import { SwiperSlide } from 'swiper/react'
import Card from './card'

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
    subTitle,
    typeName,
    viewAll,
    description,
    title,
    data,
}: Props) {
    const id = useId()
    return (
        <ContainerPrimary className="relative">
            <Carousel
                nextID="cats-bottom-nextID"
                prevID="cats-bottom-prevID"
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
            >
                {data?.map((item, index) => (
                    <SwiperSlide key={id + index}>
                        <Card {...item} />
                    </SwiperSlide>
                ))}
            </Carousel>
        </ContainerPrimary>
    )
}
