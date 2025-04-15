'use client'

import { Locale } from '@/i18n/routing'
import { useLocale } from 'next-intl'
import ContainerPrimary from '../../containers/primary'
import Banner from '../banner'
import bannerData from '../banner/bannerData'

export default function BannersMiddle() {
    const locale = useLocale() as Locale
    const banner = bannerData[locale]
    return (
        <ContainerPrimary className="mt-10 grid gap-3 lg:aspect-[16/6] lg:columns-12 lg:grid-flow-col lg:grid-rows-2 lg:gap-5">
            <Banner
                title-content=""
                image={banner?.[4]?.image}
                query={banner?.[4]?.query}
                classTitle="text-xl"
                className="col-span-12 lg:col-span-6 lg:row-span-2"
                classContent="hidden"
            />

            <Banner
                title-content=""
                image={banner?.[5]?.image}
                query={banner?.[5]?.query}
                className="col-span-12 row-span-1 lg:col-span-4"
                classContent="hidden"
            />
            <Banner
                title-content="Buy from Chaharsough + for getting more Sale and stuff"
                classTitle="lg:text-base"
                image={banner?.[6]?.image}
                classBtn="lg:text-xs hidden"
                query={banner?.[6]?.query}
                classContent="w-[13ch] text-white lg:inset-x-6 "
                className="col-span-6 row-span-1 lg:col-span-2"
            />
            <Banner
                title-content=""
                classTitle="lg:text-base"
                classBtn="lg:text-xs"
                classContent="lg:inset-x-6 hidden"
                image={banner?.[7]?.image}
                query={banner?.[7]?.query}
                className="col-span-6 row-span-1 lg:col-span-2"
            />

            <Banner
                title-content=""
                image={banner?.[8]?.image}
                query={banner?.[8]?.query}
                className="col-span-12 row-span-2 overflow-hidden rounded-2xl lg:col-span-2 lg:aspect-auto"
                classContent="text-end lg:text-start text-base-white hidden"
                classImage="w-full aspect-square lg:aspect-auto lg:mt-0"
            />
        </ContainerPrimary>
    )
}
