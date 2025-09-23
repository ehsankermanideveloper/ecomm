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
        <ContainerPrimary className="mb-5 mt-5 grid max-h-[334px] grid-cols-12 gap-5 lg:gap-5">
            <Banner
                image={banner?.[2]?.image}
                title-content=""
                query={banner?.[2]?.query}
                classTitle="-my-2  lg:my-0  w-[12ch]  lg:w-auto text-base-white "
                classBtn="text-base-white"
                classContent="hidden col-span-8"
                className="col-span-5 max-h-[334px]"
            />
            <Banner
                image={banner?.[3]?.image}
                title-content=""
                query={banner?.[3]?.query}
                classTitle="-my-2 lg:my-0 w-[12ch]  lg:w-auto text-base-white"
                classBtn="text-base-white"
                classContent="hidden"
                className="col-span-7 max-h-[334px]"
            />
        </ContainerPrimary>
    )
}
