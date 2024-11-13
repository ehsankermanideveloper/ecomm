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
import React from 'react'

const questions = [
    {
        title: 'Payment on the spot',
        description:
            'Timperdiet gravida scelerisque odio nunc. Eget felis, odio bibendum quis eget sit lorem donec diam. Volutpat sed orci turpis sit dolor est a pretium eget. Vitae turpis orci vel tellus cursus lorem vestibulum quis eu. Ut commodo, eget lorem venenatis urna.',
    },
    {
        title: 'Rhoncus nullam aliquam nam proin',
        description:
            'Timperdiet gravida scelerisque odio nunc. Eget felis, odio bibendum quis eget sit lorem donec diam. Volutpat sed orci turpis sit dolor est a pretium eget. Vitae turpis orci vel tellus cursus lorem vestibulum quis eu. Ut commodo, eget lorem venenatis urna.',
    },
    {
        title: 'Duis enim bibendum dui ut fringilla suspendisse vel sed ultricies',
        description:
            'Timperdiet gravida scelerisque odio nunc. Eget felis, odio bibendum quis eget sit lorem donec diam. Volutpat sed orci turpis sit dolor est a pretium eget. Vitae turpis orci vel tellus cursus lorem vestibulum quis eu. Ut commodo, eget lorem venenatis urna.',
    },
    {
        title: 'Lectus fringilla volutpat egestas nisi, viverra mauris',
        description:
            'Timperdiet gravida scelerisque odio nunc. Eget felis, odio bibendum quis eget sit lorem donec diam. Volutpat sed orci turpis sit dolor est a pretium eget. Vitae turpis orci vel tellus cursus lorem vestibulum quis eu. Ut commodo, eget lorem venenatis urna.',
    },
    {
        title: 'Vitae sollicitudin vitae libero tincidunt',
        description:
            'Timperdiet gravida scelerisque odio nunc. Eget felis, odio bibendum quis eget sit lorem donec diam. Volutpat sed orci turpis sit dolor est a pretium eget. Vitae turpis orci vel tellus cursus lorem vestibulum quis eu. Ut commodo, eget lorem venenatis urna.',
    },
    {
        title: 'Tellus velit vitae arcu lacinia pharetra, ut lectus pulvinar facilisis',
        description:
            'Timperdiet gravida scelerisque odio nunc. Eget felis, odio bibendum quis eget sit lorem donec diam. Volutpat sed orci turpis sit dolor est a pretium eget. Vitae turpis orci vel tellus cursus lorem vestibulum quis eu. Ut commodo, eget lorem venenatis urna.',
    },
]

export default function FAQ() {
    return (
        <>
            <HeaderMobile title="AFQ" className="lg:hidden" />
            <ContainerPrimary className="py-20">
                <div className="flex flex-col items-center gap-5">
                    <h2 className="text-5xl font-bold text-primary-600">
                        Frequently Questions
                    </h2>

                    <p className="text-xl text-grayscale-950">
                        Please report problems related to your order through the
                        contact form. Order problems will not be handled in the
                        form below.
                    </p>

                    <div className="mt-10 w-full rounded-2xl bg-[#F3F5F6] p-5 lg:p-10">
                        <Accordion
                            type="single"
                            collapsible
                            defaultValue="item-0"
                        >
                            {questions?.map((item, index) => (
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
                        Did not find your answer or question?
                    </h2>

                    <div className="flex w-full flex-col justify-evenly gap-5 rounded-2xl bg-primary-700 p-5 lg:flex-row">
                        <div className="flex items-center gap-7">
                            <Image
                                src={'/images/icons/email.png'}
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
                                <p className="text-2xl font-bold">Call</p>
                                <p className="text-2xl font-bold underline-offset-4 group-hover:underline">
                                    +98-915 570 6221
                                </p>
                            </Link>
                        </div>
                        <div className="border-b border-white lg:h-44 lg:border-s" />
                        <div className="flex items-center gap-7">
                            <Image
                                src={'/images/icons/support.png'}
                                alt=""
                                className="aspect-square w-32"
                                width={128}
                                height={128}
                            />
                            <div className="flex flex-col gap-3 text-white">
                                <p className="text-2xl font-bold">
                                    Send Message
                                </p>
                                <Link
                                    // @ts-expect-error
                                    href="/contact-us"
                                    className="rounded-xl bg-white px-5 py-1.5 font-semibold text-primary-700"
                                >
                                    Contact us form
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </ContainerPrimary>
        </>
    )
}
