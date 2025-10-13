'use client'

import ContainerPrimary from '@/components/containers/primary'
import { ArrowLeft2, Shop, TruckFast, User } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import React from 'react'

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
                                    <div className="flex aspect-square w-12 items-center justify-center rounded-full bg-[#F0F7FE] text-[#4A8CE7] md:w-14">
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

                <div className="overflow-hidden rounded-[20px] border border-[#D0D1D4]">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5325.644031532515!2d11.602055012210554!3d48.1329556711231!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x479e757e15340001%3A0x8a7d8f0123d3fa76!2sHerat%20Afghanisches%20Restaurant%20-%20M%C3%BCnchen!5e0!3m2!1sen!2sde!4v1759836254676!5m2!1sen!2sde"
                        width="427"
                        height="314"
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                </div>
            </ContainerPrimary>
        </div>
    )
}
