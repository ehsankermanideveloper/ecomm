'use client'

import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion'
import RegisterButton from './RegisterButton'
import ContainerPrimary from '@/components/containers/primary'
import { useTranslations } from 'next-intl'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Link } from '@/navigation'

export default function FaqSection() {
    const t = useTranslations()
    const faqs = [
        {
            title: t('seller-onboarding-docs-needed-question'),
            content: t('seller-onboarding-docs-needed-answer'),
        },
        {
            title: t('seller-onboarding-add-product-question'),
            content: t('seller-onboarding-add-product-answer'),
        },
        {
            title: t('seller-onboarding-shipping-cost-question'),
            content: t('seller-onboarding-shipping-cost-answer'),
        },
        {
            title: t('seller-onboarding-password-recovery-question'),
            content: t('seller-onboarding-password-recovery-answer'),
        },
        {
            title: t('seller-onboarding-benefits-question'),
            content: t('seller-onboarding-benefits-answer'),
        },
    ]
    return (
        <div id="faq">
            <ContainerPrimary className="relative flex !max-w-[79rem] flex-col items-start justify-between gap-10 md:flex-row">
                <div className="flex w-full flex-col gap-6 md:w-[630px]">
                    <h2 className="text-2xl font-medium text-[#333740]">
                        {t('FAQ')}
                    </h2>
                    <Accordion
                        type="single"
                        collapsible
                        className="w-full space-y-6"
                    >
                        {faqs.map((faq, index) => (
                            <AccordionItem
                                key={index}
                                value={`item-${index + 1}`}
                                className="rounded-2xl border px-4 text-[#4B4D4E]"
                            >
                                <AccordionTrigger className="text-start">
                                    {faq.title}
                                </AccordionTrigger>
                                <AccordionContent className="flex flex-col gap-4 text-balance">
                                    <p>{faq.content}</p>
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </div>
                <div className="flex max-w-[407px] flex-col items-center justify-center md:pt-10">
                    <img src="/landing/faq.png" alt="faq" />
                    <div className="mt-14 w-full space-y-4">
                        <p className="text-xl font-semibold text-[#333740]">
                            {t('seller-onboarding-ask-support')}
                        </p>

                        <Link href={'/contact-us'} className="block">
                            <Button
                                type="button"
                                className={cn(
                                    'w-full rounded-xl bg-[#22252B] px-4 py-2 font-medium text-white'
                                )}
                            >
                                {t('contact-support')}
                            </Button>
                        </Link>
                    </div>
                </div>
            </ContainerPrimary>
        </div>
    )
}
