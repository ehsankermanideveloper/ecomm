import React from 'react'
import WidthPrimary from '../width.primary'
import Banner from '../banner'

export default function BannersMiddle() {
    return (
        <WidthPrimary className="mt-10 flex flex-wrap gap-3 lg:gap-5">
            <Banner
                title="Renew your space"
                image="/images/landing/banner-4.png"
                url="#"
                classTitle='text-xl'
            />

            <div className="grid grid-cols-2 gap-3 lg:gap-5">
                <Banner
                    title="All About Kitchen"
                    image="/images/landing/banner-5.png"
                    url="#"
                    className="order-4 col-span-2 lg:order-1"
                />
                <Banner
                    title=""
                    image="/images/landing/banner-6.png"
                    url="#"
                    url-text=""
                    className="order-2"
                />
                <Banner
                    title=""
                    image="/images/landing/banner-7.png"
                    url="#"
                    url-text=""
                    className="order-3"
                />
            </div>

            <Banner
                title="Take care of your skin"
                image="/images/landing/banner-8.png"
                url="#"
                title-width="10ch"
                className="aspect-square w-full overflow-hidden rounded-xl lg:aspect-auto lg:w-auto"
                classImage="-mt-40 w-full lg:mt-0"
            />
        </WidthPrimary>
    )
}
