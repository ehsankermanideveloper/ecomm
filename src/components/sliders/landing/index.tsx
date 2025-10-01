'use client'
import ContainerPrimary from '@/components/containers/primary'

import Banner from '@/components/banners/banner'
import bannerData from '@/components/banners/banner/bannerData'
import { Locale } from '@/i18n/routing'
import { useLocale } from 'next-intl'
// import 'swiper/css/effect-fade'

export default function SliderLanding() {
    const locale = useLocale() as Locale
    const banner = bannerData[locale]
    return (
        <ContainerPrimary className="relative max-h-[358px] mt-5">
            <Banner
                image={banner?.[1]?.image}
                title-content=""
                query={banner?.[1]?.query}
                classTitle="-my-2 lg:my-0 w-[12ch] lg:w-auto text-base-white"
                classBtn="text-base-white"
                classContent="hidden"
            />
        </ContainerPrimary>
    )
}
