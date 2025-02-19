'use client'
import { Locale } from '@/i18n/routing'
import { useLocale } from 'next-intl'
import ContainerPrimary from '../../containers/primary'
import Banner from '../banner'
import bannerData from '../banner/bannerData'

export default function BannersTop() {
    const locale = useLocale() as Locale
    const banner = bannerData[locale]
    return (
        <ContainerPrimary className="mt-5 flex w-full gap-3 lg:gap-5">
            <Banner
                image={banner?.[2]?.image}
                title-content=""
                url={'search?q=writing'}
                classTitle="-my-2 lg:my-0 w-[12ch] lg:w-auto text-base-white"
                classBtn="text-base-white"
                classContent="hidden"
            />
            <Banner
                image={banner?.[3]?.image}
                title-content=""
                url={'search?q=back-to-school'}
                classTitle="-my-2 lg:my-0 w-[12ch] lg:w-auto text-base-white"
                classBtn="text-base-white"
                classContent="hidden"
            />
        </ContainerPrimary>
    )
}
