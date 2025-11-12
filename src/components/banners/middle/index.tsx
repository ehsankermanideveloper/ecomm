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
        <ContainerPrimary className="grid aspect-[361/254] grid-flow-col grid-rows-2 gap-3 md:aspect-[1312/556] lg:gap-5">
            <Banner
                title-content=""
                image={banner?.[4]?.image}
                query={banner?.[4]?.query}
                className="col-span-6 row-span-2 max-md:hidden"
            />

            <Banner
                title-content=""
                image={banner?.[5]?.image}
                query={banner?.[5]?.query}
                className="col-span-6 row-span-1 md:col-span-4"
            />
            <Banner
                image={banner?.[6]?.image}
                query={banner?.[6]?.query}
                className="col-span-3 row-span-1 md:col-span-2"
            />
            <Banner
                title-content=""
                image={banner?.[7]?.image}
                query={banner?.[7]?.query}
                className="col-span-3 row-span-1 md:col-span-2"
            />

            <Banner
                image={banner?.[8]?.image}
                query={banner?.[8]?.query}
                className="col-span-6 row-span-2 md:col-span-2"
                classImage="w-full md:aspect-auto md:mt-0"
            />
        </ContainerPrimary>
    )
}
