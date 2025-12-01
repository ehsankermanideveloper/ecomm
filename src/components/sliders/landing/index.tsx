'use client'
import ContainerPrimary from '@/components/containers/primary'

import Banner from '@/components/banners/banner'
import bannerData from '@/components/banners/banner/bannerData'
import { Locale } from '@/i18n/routing'
import { useLocale } from 'next-intl'

export default function SliderLanding() {
    const locale = useLocale() as Locale
    const banner = bannerData[locale]
    return (
        <ContainerPrimary className="relative mt-5 max-h-[358px]">
            <Banner image={banner?.[1]?.image} query={banner?.[1]?.query} />
        </ContainerPrimary>
    )
}
