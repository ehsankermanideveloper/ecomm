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
        <ContainerPrimary className="mt-10">
            <Link
                // @ts-expect-error
                href={banner?.[9]?.link}
                className="relative flex h-60 items-center justify-start overflow-hidden rounded-[1.25rem] bg-cover bg-center bg-no-repeat lg:h-96"
                style={{
                    backgroundImage: `url(${banner?.[9]?.image})`,
                    backgroundPositionX: '30%',
                    backgroundPositionY: 'center',
                }}
            >
                {false && (
                    <div className="relative flex w-full flex-col gap-4 p-5 lg:flex-row lg:p-10">
                        <div className="flex w-48 flex-col gap-3 lg:w-[26.25rem] lg:gap-5">
                            <p className="text-base font-black leading-tight text-base-white lg:text-[2rem]">
                                Revitalize Your Routine: MegaSkincare Sale
                                Extravaganza
                            </p>
                            <ButtonShop
                                url="/search/ec-1729343081480-Postel-and-Crayon"
                                className="text-base-white"
                            />
                            <p className="hidden text-base font-medium text-base-white lg:block">
                                Radiant Savings Await! Elevate Your Skincare
                                Routine. Exclusive Sale on Premium Products.
                                Unlock Your Natural Glow Today!
                            </p>
                        </div>
                        <div className="relative ms-auto h-auto w-36 lg:w-72">
                            <Image
                                width={200}
                                priority={false}
                                height={200}
                                src="/images/landing/banner-9-1.png"
                                alt=""
                            />
                        </div>
                    </div>
                )}
            </Link>
        </ContainerPrimary>
    )
}
