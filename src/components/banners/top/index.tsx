'use client'
import React from 'react'
import Banner from '../banner'
import ContainerPrimary from '../../containers/primary'

export default function BannersTop() {
    return (
        <ContainerPrimary className="mt-5 flex w-full gap-3 lg:gap-5">
            <Banner
                image="/images/banners/2.png"
                title-content=""
                url="/search/ec-1728468778629-Non-Persian-Printed-Books"
                classTitle="-my-2 lg:my-0 w-[12ch] lg:w-auto text-base-white"
                classBtn="text-base-white"
                classContent="hidden"
            />
            <Banner
                image="/images/banners/3.png"
                title-content=""
                url="/search/ec-1725102717982-Marker"
                classTitle="-my-2 lg:my-0 w-[12ch] lg:w-auto text-base-white"
                classBtn="text-base-white"
                classContent="hidden"
            />
        </ContainerPrimary>
    )
}
