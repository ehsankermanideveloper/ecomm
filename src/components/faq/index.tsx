'use client'
import ContainerPrimary from '@/components/containers/primary'
import Image from '@/components/image'
import HeaderMobile from '@/components/mobileLayout/headerMobile'
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion'
import { Link } from '@/navigation'
import useFAQ from '@/queries/faq/useFAQ'
import React from 'react'

export default function FAQ() {
    const data = useFAQ()
    return (
        <>
            <HeaderMobile title="AFQ" className="lg:hidden" />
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
                            type="single"
                            collapsible
                            defaultValue="item-0"
                        >
                            {
                            //@ts-ignore
                            data?.faq?.map((item, index) => (
                                <AccordionItem
                                    value={`item-${index}`}
                                    className="mb-4 rounded-2xl bg-white px-5"
                                >
                                    <AccordionTrigger className="text-start font-bold lg:text-lg">
                                        {item?.title}
                                    </AccordionTrigger>
                                    <AccordionContent className="text-[#3C3C43D9]">
                                        {item?.description}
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
                                src={'/images/icons/email.png'}
                                        priority={false}
                                alt=""
                                className="aspect-square w-32"
                                width={128}
                                height={128}
                            />
                            <Link
                                // @ts-expect-error
                                href={`tel:+989155706221`}
                                className="group flex flex-col gap-3 text-white"
                            >
                                <p className="text-2xl font-bold">
                                    {data?.call}
                                </p>
                                <p
                                    className="text-2xl font-bold underline-offset-4 group-hover:underline"
                                    dir="ltr"
                                >
                                    +98-915 570 6221
                                </p>
                            </Link>
                        </div>
                        <div className="border-b border-white lg:h-44 lg:border-s" />
                        <div className="flex items-center gap-7">
                            <Image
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
                                    // @ts-expect-error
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
        </>
    )
}
