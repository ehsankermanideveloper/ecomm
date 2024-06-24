import { Children } from '@/_types'
import { ArrowLeft2, ArrowRight2 } from 'iconsax-react'
import Link from 'next/link'
import React from 'react'
import { Navigation } from 'swiper/modules'
import { Swiper, SwiperProps } from 'swiper/react'
import { SwiperOptions } from 'swiper/types'

type Props = Children & {
    title: string
    url: string
    nextEl: string
    prevEl: string
    responsive?: Pick<SwiperOptions, 'breakpoints'>
}

export default function Carousel(props: Props) {
    return (
        <div className="relative">
            {/* title */}
            <div className="mb-4 flex items-center justify-between text-black lg:mb-7">
                <p className="text-xl font-bold leading-tight lg:text-[2rem]">
                    {props.title}
                </p>
                <Link
                    href={props.url}
                    className="text-base font-medium lg:text-2xl"
                >
                    View all
                </Link>
            </div>

            <Swiper
                modules={[Navigation]}
                {...props.responsive}
                navigation={{
                    nextEl: `#${props.nextEl}`,
                    prevEl: `#${props.prevEl}`,
                }}
            >
                {props.children}
            </Swiper>

            {/* navigation buttons */}
            <div className="absolute top-1/2 z-10 hidden w-full -translate-y-1/2 items-center justify-between lg:flex">
                <button
                    id={props.prevEl}
                    type="button"
                    className="-ms-6 flex aspect-square w-12 items-center justify-center rounded-full bg-white text-[#292D32] shadow-xl"
                >
                    <ArrowLeft2 />
                </button>
                <button
                    id={props.nextEl}
                    type="button"
                    className="-me-6 flex aspect-square w-12 items-center justify-center rounded-full bg-white text-[#292D32] shadow-xl"
                >
                    <ArrowRight2 />
                </button>
            </div>
        </div>
    )
}
