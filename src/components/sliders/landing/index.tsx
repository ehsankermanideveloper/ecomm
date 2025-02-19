'use client'
import ContainerPrimary from '@/components/containers/primary'
import { EffectFade, Navigation, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'

import 'swiper/css/effect-fade'
import data from './data'
import bannerData from '@/components/banners/banner/bannerData'
import { Locale } from '@/i18n/routing'
import { Link } from '@/navigation'
import { useLocale } from 'next-intl'
import CarouselNavigationButton from '../../carousels/carousel/NavigationButton'
import CarouselPagination from '../../carousels/carousel/Pagination'

export default function SliderLanding() {
    const locale = useLocale() as Locale
    const banner = bannerData[locale]
    return (
        <ContainerPrimary className="relative mt-5">
            <Swiper
                modules={[Navigation, Pagination, EffectFade]}
                effect="fade"
                slidesPerView={1}
                navigation={{
                    nextEl: '#slider-nextID',
                    prevEl: '#slider-prevID',
                }}
                pagination={{
                    el: '#pagination-slider',
                    clickable: true,
                }}
            >
                {data?.map((item, index) => (
                    <SwiperSlide key={`landing-slider-${index}`}>
                        <Link
                            // @ts-expect-error
                            href={item?.url}
                        >
                            <img
                                src={banner?.[1]?.image}
                                className="w-full"
                                alt=""
                            />
                        </Link>
                    </SwiperSlide>
                ))}
            </Swiper>

            <CarouselNavigationButton
                prevID="slider-prevID"
                nextID="slider-nextID"
                className="bottom-10 end-16 top-auto w-auto gap-3"
            />

            <CarouselPagination paginateID="pagination-slider" style={1} />
        </ContainerPrimary>
    )
}
