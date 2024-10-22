'use client'

import React, { FormEvent } from 'react'
import ContainerPrimary from '../containers/primary'
import Image from '../image'
import { Input, TextArea } from '../form'
import { Call } from 'iconsax-react'
import { Link } from '@/navigation'
import ContactUsButton from './button'
import { divide } from 'lodash'
import HeaderMobile from '../mobileLayout/headerMobile'

export default function ContactUs() {
    const cardData = [
        {
            title: 'Need Help?',
            description:
                "Visit the Bsla.shop Help Center to find answers to common questions, use our online chat and more. You may also contact our customer services team. For Sam's Club support, please visit Help Center.",
        },
        {
            title: 'Media adn Journalists',
            description:
                "Visit the Bsla.shop Help Center to find answers to common questions, use our online chat and more. You may also contact our customer services team. For Sam's Club support, please visit Help Center.",
        },
        {
            title: 'Suppliers',
            description:
                "Visit the Bsla.shop Help Center to find answers to common questions, use our online chat and more. You may also contact our customer services team. For Sam's Club support, please visit Help Center.",
        },
    ]
    const handleSubmit = (e: FormEvent) => {
        e.preventDefault()
    }
    return (
        <>
            <HeaderMobile title="Contact Us" className="lg:hidden" />
            <ContainerPrimary className="py-20">
                <div className="relative mx-auto flex max-w-[39rem] items-center justify-center">
                    <Image
                        src={'/images/map-pattern.png'}
                        width={613}
                        height={322}
                        alt=""
                    />

                    <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-4 text-center">
                        <h2 className="text-5xl font-bold">
                            Lets Get in{' '}
                            <span className="text-primary-500">Touch!</span>
                        </h2>
                        <p className="text-lg font-medium text-grayscale-950">
                            Have a question or need assistance? Reach out to us
                            via email, phone, or the contact form below. We're
                            eager to assist you.
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
                    <div>
                        <form
                            className="grid grid-cols-2 gap-6"
                            onSubmit={handleSubmit}
                        >
                            <Input label="Full Name" />
                            <Input label="Phone Number" />

                            <div className="col-span-2">
                                <TextArea label="Message" />
                            </div>

                            <div className="col-span-2 flex justify-end">
                                <button
                                    type="submit"
                                    className="rounded-lg bg-primary-600 px-10 py-1.5 text-white duration-200 hover:bg-primary-700"
                                >
                                    Send
                                </button>
                            </div>
                        </form>

                        <div className="mt-10 flex gap-10">
                            <ContactUsButton
                                type="tel"
                                title="Call"
                                value="123 356 897"
                            />

                            <ContactUsButton
                                type="mailto"
                                title="Email"
                                value="hi@bsla.dev"
                            />
                        </div>
                    </div>
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d52702.08758454754!2d62.16987053981819!3d34.35351996000245!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3f3ce6a894be6cf7%3A0x9db9f81752d677c4!2sHerat%2C%20Afghanistan!5e0!3m2!1sen!2sde!4v1729413549718!5m2!1sen!2sde"
                        loading="lazy"
                        className="aspect-[3/2] w-full border-0"
                    />
                </div>

                <div className="mt-10 flex flex-col gap-10">
                    <div className="flex flex-col items-center gap-5">
                        <h2 className="text-5xl font-bold">
                            Popular Inquiries
                        </h2>
                        <p className="text-xl text-grayscale-950">
                            We're constantly trying to express ourselves and
                            actualize our dreams.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                        {cardData?.map((item, index) => (
                            <div
                                key={`info-card-${index}`}
                                className="rounded-lg bg-grayscale-50 p-5"
                            >
                                <h4 className="text-2xl font-semibold text-grayscale-950">
                                    {item?.title}
                                </h4>
                                <p className="text-xl font-medium text-grayscale-950">
                                    {item?.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </ContainerPrimary>
        </>
    )
}
