'use client'
import ContainerPrimary from '@/components/containers/primary'
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion'
import formatAfghanPhoneNumber from '@/lib/formatAfghanPhoneNumber'
import { Link } from '@/navigation'
import getFAQdata, { FaqItem } from '@/queries/faq/useFAQ'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import LayoutMobile from '../mobileLayout'
import { LocaleCode } from '@/hooks/useLocale'
import { useSearchParams } from 'next/navigation'
import { useEffect } from 'react'

export default function FAQ({ locale }: { locale: LocaleCode }) {
    const t = useTranslations()
    const supportPhone = process.env.NEXT_PUBLIC_SUPPORT_PHONE
    const data = getFAQdata(locale)
    const params = useSearchParams()
    const id = params.get('id') ?? ''
    useEffect(() => {
        if (id) {
            document
                .getElementById(id)
                ?.scrollIntoView({ behavior: 'smooth', block: 'center' })
        }
    }, [id, data])

    return (
        <LayoutMobile title={t('FAQ')} backUrl="/">
            <ContainerPrimary className="py-20">
                <div className="flex flex-col items-center gap-5">
                    <h2 className="text-5xl font-bold text-primary-600">
                        {data?.title}
                    </h2>

                    <p className="text-xl text-grayscale-950">
                        {data?.description}
                    </p>

                    <div className="mt-10 w-full rounded-2xl bg-[#F3F5F6] p-5 lg:p-10">
                        <Accordion
                            type="multiple"
                            value={
                                id.length > 0
                                    ? data?.faqs?.map((item) => item.key)
                                    : []
                            }
                        >
                            {data?.faqs?.map((item: any, index: number) => (
                                <AccordionItem
                                    key={index}
                                    value={item.key}
                                    className="mb-4 rounded-2xl bg-white px-5"
                                >
                                    <AccordionTrigger
                                        id={item?.key}
                                        className="text-start text-lg font-bold text-grayscale-950"
                                    >
                                        {item?.title}
                                    </AccordionTrigger>

                                    <AccordionContent className="relative">
                                        <Accordion
                                            type="single"
                                            defaultValue={id}
                                        >
                                            {item?.faqs?.map(
                                                (faq: FaqItem, i: number) => (
                                                    <AccordionItem
                                                        key={i}
                                                        value={faq.key}
                                                        className="mb-4 rounded-2xl bg-white px-5"
                                                    >
                                                        <AccordionTrigger
                                                            id={faq.key}
                                                            className="text-start font-semibold text-grayscale-900"
                                                        >
                                                            {faq?.title}
                                                        </AccordionTrigger>
                                                        <AccordionContent className="text-grayscale-700">
                                                            {faq?.description}
                                                        </AccordionContent>
                                                    </AccordionItem>
                                                )
                                            )}
                                            {index === 0 && (
                                                <AccordionItem
                                                    value={'hjkhj'}
                                                    className="mb-4 rounded-2xl bg-white px-5"
                                                >
                                                    <AccordionTrigger className="text-start font-semibold text-grayscale-900">
                                                        <Link
                                                            href={
                                                                '/faq/account-settings-verification'
                                                            }
                                                        >
                                                            {t(
                                                                'AccountSetting&Verification'
                                                            )}
                                                        </Link>
                                                    </AccordionTrigger>
                                                </AccordionItem>
                                            )}
                                        </Accordion>
                                    </AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    </div>
                </div>

                <div className="mt-20 flex flex-col items-center gap-8">
                    <h2 className="text-4xl font-medium">
                        {data?.answerQuestion}
                    </h2>

                    <div className="flex w-full flex-col justify-evenly gap-5 rounded-2xl bg-primary-700 p-5 lg:flex-row">
                        <div className="flex items-center gap-7">
                             <Image
                   loading="lazy"
                                src={'/images/icons/email.png'}
                                priority={false}
                                alt=""
                                className="aspect-square w-32"
                                width={128}
                                height={128}
                            />
                            <Link
                                // @ts-expect-error
                                href={`tel:${supportPhone}`}
                                className="group flex flex-col gap-3 text-white"
                            >
                                <p className="text-2xl font-bold">
                                    {data?.call}
                                </p>
                                <p
                                    className="text-2xl font-bold underline-offset-4 group-hover:underline"
                                    dir="ltr"
                                >
                                    {formatAfghanPhoneNumber(
                                        supportPhone as string
                                    )}
                                </p>
                            </Link>
                        </div>
                        <div className="border-b border-white lg:h-44 lg:border-s" />
                        <div className="flex items-center gap-7">
                             <Image
                   loading="lazy"
                                src={'/images/icons/support.png'}
                                priority={false}
                                alt=""
                                className="aspect-square w-32"
                                width={128}
                                height={128}
                            />
                            <div className="flex flex-col gap-3 text-white">
                                <p className="text-2xl font-bold">
                                    {data?.sendMessage}
                                </p>
                                <Link
                                    href="/contact-us"
                                    className="rounded-xl bg-white px-5 py-1.5 font-semibold text-primary-700"
                                >
                                    {data?.contactUsForm}
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </ContainerPrimary>
        </LayoutMobile>
    )
}
