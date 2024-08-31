'use client'
import React from 'react'
import Banner from '../banner'
import ContainerPrimary from '../../containers/primary'

export default function BannersTop() {
    return (
        <ContainerPrimary className="mt-5 flex w-full items-start gap-3 lg:gap-5">
            <Banner
                image="/images/landing/banner-2.png"
                title-content="Kids Care Products"
                url="/search/ec-1725102717982-Marker"
                classTitle="-my-2 lg:my-0 w-[12ch] lg:w-auto text-base-white"
                classBtn="text-base-white"
            />
            <Banner
                image="/images/landing/banner-1.png"
                title-content="Be a Beauty glow-getter"
                url="/search/ec-1725102717982-Marker"
                classTitle="-my-2 lg:my-0 w-[12ch] lg:w-auto text-base-white"
                classBtn="text-base-white"
            />
        </ContainerPrimary>
    )
}
