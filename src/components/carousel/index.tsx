import { Children } from '@/_types'
import React from 'react'
import { Navigation } from 'swiper/modules'
import { Swiper } from 'swiper/react'
import { SwiperOptions } from 'swiper/types'
import Title from './Title'
import CarouselNavigationButton from './NavigationButton'

type Props = Children & {
    title?: string
    url?: string
    nextID: string
    prevID: string
    responsive?: NonNullable<SwiperOptions['breakpoints']>
}

export default function Carousel(props: Props) {
    const { title, url, nextID, prevID, responsive } = props

    return (
        <div className="relative">
            {title && url && <Title {...{ title, url }} />}

            <Swiper
                modules={[Navigation]}
                breakpoints={responsive}
                navigation={{
                    nextEl: `#${nextID}`,
                    prevEl: `#${prevID}`,
                }}
            >
                {props.children}
            </Swiper>

            {/* navigation buttons */}
            <CarouselNavigationButton {...{ nextID, prevID }} />
        </div>
    )
}
