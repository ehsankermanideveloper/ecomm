import React from 'react'
import WidthPrimary from '../width.primary'
import Banner from '../banner'

export default function BannersMiddle() {
    return (
        <WidthPrimary className="mt-10 flex flex-wrap gap-5">
            <Banner
                title="Renew your space"
                image="/images/landing/banner-4.png"
                url="#"
            />

            <div className="inline-flex max-w-[26.25rem] flex-wrap gap-5">
                <Banner
                    title="All About Kitchen"
                    image="/images/landing/banner-5.png"
                    url="#"
                />
                <Banner
                    title=""
                    image="/images/landing/banner-6.png"
                    url="#"
                    url-text=""
                />
                <Banner
                    title=""
                    image="/images/landing/banner-7.png"
                    url="#"
                    url-text=""
                />
            </div>

            <Banner
                title="Take care of your skin"
                image="/images/landing/banner-8.png"
                url="#"
                title-width="10ch"
            />
        </WidthPrimary>
    )
}
