import React from 'react'
import Banner from '../banner'
import WidthPrimary from '../width.primary'

export default function BannersTop() {
    return (
        <WidthPrimary>
            <div className="flex items-start gap-3 lg:gap-5">
                <Banner
                    image="/images/landing/banner-2.png"
                    title="Kids Care Products"
                    url="#"
                />
                <Banner
                    image="/images/landing/banner-1.png"
                    title="Be a Beauty glow-getter"
                    url=""
                />
            </div>
        </WidthPrimary>
    )
}
