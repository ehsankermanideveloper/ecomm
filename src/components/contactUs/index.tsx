'use client'

import Image from 'next/image'
import ContainerPrimary from '../containers/primary'

import { LocaleCode } from '@/hooks/useLocale'
import getContactUsData from '@/queries/contact-us/useContactUs'
import ContactForm from './ContactForm'
import LayoutMobile from '../mobileLayout'
import { useLocale, useTranslations } from 'next-intl'

export default function ContactUs() {
    const locale = useLocale()
    const t = useTranslations()
    const data = getContactUsData(locale as LocaleCode)

    return (
        <LayoutMobile title={t('contact-us')} backUrl="/">
            <ContainerPrimary className="lg:py-20">
                <div className="relative flex items-center justify-center md:mx-auto md:max-w-[39rem]">
                    <Image
                        src={'/images/map-pattern.png'}
                        priority={false}
                        width={613}
                        height={322}
                        alt=""
                    />

                    <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-4 text-center">
                        <h2 className="text-3xl font-bold lg:text-5xl">
                            {data?.title && (
                                <div
                                    dangerouslySetInnerHTML={{
                                        __html: data?.title,
                                    }}
                                />
                            )}
                        </h2>
                        <p className="font-medium text-grayscale-950 lg:text-lg">
                            {data?.description}
                        </p>
                    </div>
                </div>
                <ContactForm />

                <div className="mt-10 flex flex-col gap-10">
                    <div className="flex flex-col items-center gap-5">
                        <h2 className="text-3xl font-bold lg:text-5xl">
                            {data?.popularInquiries}
                        </h2>
                        <p className="text-xl text-grayscale-950">
                            {data?.popularInquiriesDescription}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                        {data?.popularInquiriesItem?.map(
                            (
                                item: { title: string; description: string },
                                index: number
                            ) => (
                                <div
                                    key={`info-card-${index}`}
                                    className="rounded-lg bg-grayscale-50 p-5"
                                >
                                    <h4 className="text-2xl font-semibold text-grayscale-950">
                                        {item?.title}
                                    </h4>
                                    <p className="mt-5 leading-loose text-grayscale-950">
                                        {item?.description}
                                    </p>
                                </div>
                            )
                        )}
                    </div>
                </div>
            </ContainerPrimary>
        </LayoutMobile>
    )
}
