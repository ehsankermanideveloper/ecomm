'use client'

import { FormEvent, useState } from 'react'
import ContainerPrimary from '../containers/primary'
import { Input, TextArea } from '../form'
import Image from 'next/image'

import ContactUsButton from './button'
import useContactUs from '@/queries/contact-us/useContactUs'
import { useTranslations } from 'next-intl'
import formatAfghanPhoneNumber from '@/lib/formatAfghanPhoneNumber'
import { cn } from '@/lib/utils'
import LayoutMobile from '../mobileLayout'

export default function ContactUs() {
    const latitude = '34.35351996000245'
    const longitude = '62.16987053981819'

    const [form, setForm] = useState({
        name: '',
        phone: '',
        message: '',
    })
    const supportPhone = process.env.NEXT_PUBLIC_SUPPORT_PHONE
    const supportEmail = process.env.NEXT_PUBLIC_SUPPORT_EMAIL
    const t = useTranslations()
    const data = useContactUs()

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }
    const handleSubmit = (e: FormEvent) => {
        e.preventDefault()

        const mailtoLink = `mailto:support@bsla.com?subject=Contact Form Submission&body=Name: ${encodeURIComponent(
            form.name
        )}%0APhone: ${encodeURIComponent(form.phone)}%0AMessage: ${encodeURIComponent(
            form.message
        )}`

        const link = document.createElement('a')
        link.href = mailtoLink
        link.style.display = 'none'
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)

        // window.open(mailtoLink, '_self')

        setForm({
            name: '',
            phone: '',
            message: '',
        })
    }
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
                            <div
                                dangerouslySetInnerHTML={{
                                    __html: data?.title,
                                }}
                            />
                        </h2>
                        <p className="font-medium text-grayscale-950 lg:text-lg">
                            {data?.description}
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
                    <div>
                        <form
                            className="flex grid-cols-1 flex-col gap-6 pt-4 md:grid md:grid-cols-2 md:pt-0"
                            onSubmit={handleSubmit}
                        >
                            <Input
                                type="text"
                                label={t('name-full')}
                                value={form.name}
                                onChange={handleChange}
                                required
                                name="name"
                            />
                            <Input
                                type="tel"
                                label={t('phone-number')}
                                value={form.phone}
                                onChange={handleChange}
                                required
                                name="phone"
                            />

                            <div className="col-span-2">
                                <TextArea
                                    label={t('message')}
                                    value={form.message}
                                    onChange={handleChange}
                                    required
                                    name="message"
                                />
                            </div>

                            <div className="col-span-2 flex justify-end">
                                <button
                                    type="submit"
                                    className={cn(
                                        'rounded-lg bg-primary-600 px-10 py-1.5 text-white duration-200 hover:bg-primary-700',
                                        form.name && form.phone && form.message
                                            ? ''
                                            : 'pointer-events-none opacity-70'
                                    )}
                                >
                                    {t('send')}
                                </button>
                            </div>
                        </form>

                        <div className="mt-10 flex flex-col gap-10 md:flex-row">
                            <ContactUsButton
                                type="tel"
                                title={t('call')}
                                value={formatAfghanPhoneNumber(
                                    supportPhone as string
                                )}
                            />

                            <ContactUsButton
                                type="mailto"
                                title={t('email')}
                                value={supportEmail as string}
                            />
                        </div>
                    </div>
                    <iframe
                        src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d52702.08758454754!2d${longitude}!3d${latitude}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3f3ce6a894be6cf7%3A0x9db9f81752d677c4!2sHerat%2C%20Afghanistan!5e0!3m2!1sen!2sde!4v1729413549718!5m2!1sen!2sde`}
                        loading="lazy"
                        className="aspect-[3/2] w-full border-0"
                    />
                </div>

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
                        {//@ts-ignore
                        data?.popularInquiriesItem?.map((item, index) => (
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
                        ))}
                    </div>
                </div>
            </ContainerPrimary>
        </LayoutMobile>
    )
}
