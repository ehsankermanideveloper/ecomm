'use client'
import React from 'react'
import ContainerPrimary from '../containers/primary'
import { CallCalling, Shop, TruckFast } from 'iconsax-react'
import Carousel from '../carousels/carousel'
import { SwiperSlide } from 'swiper/react'

interface ISupportSection {
    variant?: '3columns'
}

const fakeData = [
    { title: 'پشتیبانی رایگان ۲۴ ساعته', Icon: CallCalling },
    { title: 'ایجاد دکان رایگان', Icon: Shop },
    { title: 'ارسال ۱۰۰٪ رایگان', Icon: TruckFast },
]

export default function SupportSection({
    variant = '3columns',
}: ISupportSection) {
    if (variant === '3columns')
        return (
            <ContainerPrimary>
                <Carousel
                    nextID="next-support-columns-3"
                    prevID="prev-support-columns-3"
                    responsive={{
                        320: {
                            spaceBetween: 16,
                            slidesPerView: 3,
                        },
                        1024: {
                            spaceBetween: 16,
                            slidesPerView: 3,
                        },
                    }}
                >
                    {fakeData.map(({ title, Icon }, index) => (
                        <SwiperSlide
                            key={'3columns-support' + index}
                            className="line-clamp-1 !flex !h-auto items-center justify-center gap-2 rounded-lg bg-grayscale-50 p-3 text-xl font-semibold text-grayscale-950 max-lg:flex-col max-lg:text-center max-lg:text-xs"
                        >
                            <Icon
                                className="text-primary-600"
                                size={28}
                                variant="Outline"
                            />
                            {title}
                        </SwiperSlide>
                    ))}
                </Carousel>
            </ContainerPrimary>
        )

    return null
}
