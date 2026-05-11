'use client'

import ContainerPrimary from '@/components/containers/primary'
import { ArrowLeft2, Shop, TruckFast, User } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import React from 'react'
import Image from 'next/image'

export default function QasedSection() {
    const t = useTranslations()
    const qasedItems = [
        {
            icon: <Shop variant="Bold" className="md:!h-8 md:!w-8" />,
            title: t('seller'),
        },
        {
            icon: <TruckFast variant="Bold" className="md:!h-8 md:!w-8" />,
            title: t('qased-express'),
        },
        {
            icon: <User variant="Bold" className="md:!h-8 md:!w-8" />,
            title: t('customer'),
        },
    ]
    return (
        <div>
            <ContainerPrimary className="relative flex !max-w-[79rem] flex-col gap-8 md:flex-row md:gap-[108px]">
                <div className="flex max-w-[729px] flex-col">
                    <h3 className="text-center text-xl font-normal text-grayscale-950 md:text-start md:text-2xl">
                        {t.rich('seller-onboarding-qased-smart-shipping', {
                            qased: (text) => (
                                <span className="font-extrabold">{text}</span>
                            ),
                        })}
                    </h3>
                    <p className="mt-2 text-center text-sm font-normal text-[#737780] md:text-start md:text-xl">
                        {t('seller-onboarding-qased-service-desc')}
                    </p>

                    <div className="relative mt-8 flex items-start justify-between gap-2 md:mt-auto">
                        {qasedItems?.map((item, index) => (
                            <React.Fragment key={`qased-item-${index}`}>
                                <div className="relative flex h-[85px] flex-col items-center justify-start md:h-[92px]">
                                    <div className="flex aspect-square w-12 items-center justify-center rounded-full bg-primary-50 text-primary-600 md:w-14">
                                        {item.icon}
                                    </div>

                                    <p className="absolute bottom-0 left-1/2 -translate-x-1/2 text-nowrap text-center text-sm text-grayscale-950 md:text-lg">
                                        {item.title}
                                    </p>
                                </div>

                                {index !== qasedItems.length - 1 && (
                                    <div className="relative mt-6 flex flex-grow items-center">
                                        <div className="flex-grow border-t border-dashed border-[#737780]" />
                                        <ArrowLeft2 size={10} />
                                    </div>
                                )}
                            </React.Fragment>
                        ))}
                    </div>
                </div>

                {/* map location */}

                <div className="flex items-center justify-center">
                     <Image
                   loading="lazy"
                        src="/landing/qased-map.jpg"
                        height={314}
                        width={427}
                        alt=""
                    />
                </div>
            </ContainerPrimary>
        </div>
    )
}
