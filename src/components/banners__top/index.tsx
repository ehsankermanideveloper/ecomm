import React from 'react'
import Banner from '../banner'
import WidthPrimary from '../width__primary'

export default function BannersTop() {
    return (
        <WidthPrimary className="mt-5 flex items-start gap-3 lg:gap-5">
            <Banner
                image="/images/landing/banner-2.png"
                title-content="Kids Care Products"
                url="#"
                classTitle="-my-2 lg:my-0 w-[12ch] lg:w-auto"
            />
            <Banner
                image="/images/landing/banner-1.png"
                title-content="Be a Beauty glow-getter"
                url="#"
                classTitle="-my-2 lg:my-0 w-[12ch] lg:w-auto"
            />
        </WidthPrimary>
    )
}
