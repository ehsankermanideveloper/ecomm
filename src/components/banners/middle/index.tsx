'use client'

import { Locale } from '@/i18n/routing'
import { useLocale } from 'next-intl'
import ContainerPrimary from '../../containers/primary'
import Banner from '../banner'
import bannerData from '../banner/bannerData'
import { BannerData, WidgetsType } from '@/queries/widgets/getWidgetsData'
import { useEffect } from 'react'
import ShowStaticBanner from '@/components/homePageWidgets/ShowStaticBanner'

interface IBannersMiddle extends WidgetsType<BannerData> {}
export default function BannersMiddle({ data }: IBannersMiddle) {
    useEffect(() => {
        if (data) console.log({ data })
    }, [data])
    const locale = useLocale() as Locale
    const banner = bannerData[locale]

    const banner1 = data?.find((r) => r.priority === 0)
    const banner2 = data?.find((r) => r.priority === 1)
    const banner3 = data?.find((r) => r.priority === 2)
    const banner4 = data?.find((r) => r.priority === 3)
    const banner5 = data?.find((r) => r.priority === 4)
    return (
        <ContainerPrimary className="grid aspect-[361/254] grid-flow-col grid-rows-2 gap-3 md:aspect-[1312/556] lg:gap-5">
            <ShowStaticBanner
                href={banner1?.data?.href}
                img={banner1?.data?.img?.desktop?.file?.link!}
                imgMobile={banner1?.data?.img?.mobile?.file?.link!}
                className="col-span-6 row-span-2 max-md:hidden"
            />

            <ShowStaticBanner
                href={banner2?.data?.href}
                img={banner2?.data?.img?.desktop?.file?.link!}
                imgMobile={banner2?.data?.img?.mobile?.file?.link!}
                className="col-span-6 row-span-1 md:col-span-4"
            />

            <ShowStaticBanner
                href={banner3?.data?.href}
                img={banner3?.data?.img?.desktop?.file?.link!}
                imgMobile={banner3?.data?.img?.mobile?.file?.link!}
                className="col-span-3 row-span-1 md:col-span-2"
            />

            <ShowStaticBanner
                href={banner4?.data?.href}
                img={banner4?.data?.img?.desktop?.file?.link!}
                imgMobile={banner4?.data?.img?.mobile?.file?.link!}
                className="col-span-3 row-span-1 md:col-span-2"
            />

            <ShowStaticBanner
                href={banner5?.data?.href}
                img={banner5?.data?.img?.desktop?.file?.link!}
                imgMobile={banner5?.data?.img?.mobile?.file?.link!}
                className="col-span-6 row-span-2 md:col-span-2"
            />
        </ContainerPrimary>
    )
}
