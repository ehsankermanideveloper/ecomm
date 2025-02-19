'use client'

import { Locale } from '@/i18n/routing'
import { Link } from '@/navigation'
import { useLocale } from 'next-intl'
import Image from 'next/image'
import ContainerPrimary from '../../containers/primary'
import ButtonShop from '../../ui/button.shop'
import bannerData from '../banner/bannerData'

export default function BannersBottom() {
    const locale = useLocale() as Locale
    const banner = bannerData[locale]
    return (
        <ContainerPrimary className="lg:mt-10">
            <Link
                // @ts-expect-error
                href={banner?.[9]?.link}
            >
                <Image
                    width={1366}
                    height={360}
                    src={banner?.[9]?.image}
                    alt=""
                    className="w-full"
                />
            </Link>
        </ContainerPrimary>
    )
}
