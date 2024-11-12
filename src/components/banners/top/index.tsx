'use client'
import React from 'react'
import Banner from '../banner'
import ContainerPrimary from '../../containers/primary'
import { useTranslations } from 'next-intl'

export default function BannersTop() {
    const banner = useTranslations('banners')
    return (
        <ContainerPrimary className="mt-5 flex w-full gap-3 lg:gap-5">
            <Banner
                image={banner('2.image')}
                title-content=""
                url={banner('1.link')}
                classTitle="-my-2 lg:my-0 w-[12ch] lg:w-auto text-base-white"
                classBtn="text-base-white"
                classContent="hidden"
            />
            <Banner
                image={banner('3.image')}
                title-content=""
                url={banner('3.link')}
                classTitle="-my-2 lg:my-0 w-[12ch] lg:w-auto text-base-white"
                classBtn="text-base-white"
                classContent="hidden"
            />
        </ContainerPrimary>
    )
}
