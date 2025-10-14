'use client'
import ContainerPrimary from '@/components/containers/primary'
import { useTranslations } from 'next-intl'
import { useSearchParams } from 'next/navigation'
import { useEffect } from 'react'
import RegisterButton from './RegisterButton'

export default function RegisterSection() {
    const t = useTranslations()
    const listItems = [
        {
            title: t('seller-onboarding-step-form-fill'),
            description: t('seller-onboarding-step-form-desc'),
        },
        {
            title: t('seller-onboarding-step-call'),
            description: t('seller-onboarding-step-call-desc'),
        },
        {
            title: t('seller-onboarding-step-training'),
            description: t('seller-onboarding-step-training-desc'),
        },
        {
            title: t('seller-onboarding-step-start-selling'),
            description: t('seller-onboarding-step-start-desc'),
        },
    ]
    const id = useSearchParams().get('id')

    useEffect(() => {
        if (id) {
            document
                .getElementById(id)
                ?.scrollIntoView({ behavior: 'smooth', block: 'center' })
        }
    }, [id])

    return (
        <div id="seller-register-step" className="px-4 lg:px-0">
            <ContainerPrimary className="relative z-10 flex !max-w-[79rem] flex-col items-center justify-between gap-10 rounded-[20px] bg-[linear-gradient(249.84deg,_#F0F7FE_14.61%,_#DEEBFB_75.58%)] px-6 py-10 md:flex-row md:px-20 md:py-10">
                <div className="absolute left-1/2 top-0 z-0 h-4 w-[92%] -translate-x-1/2 -translate-y-full rounded-t-full bg-[#DEEBFB]" />
                <div className="space-y-10">
                    <h3 className="flex flex-col gap-1 text-2xl font-medium text-grayscale-950">
                        {t('seller-onboarding-registration-steps')}
                        <div className="h-px w-56 bg-[linear-gradient(-270deg,rgba(238,246,254,0.02)_0%,#000000_100%)]" />
                    </h3>

                    <div className="flex flex-col gap-6">
                        {listItems?.map((item, index) => (
                            <div
                                key={`register-item-${index}`}
                                className="flex items-start gap-5"
                            >
                                <div className="relative flex h-[34px] w-[26px] items-center justify-center rounded-full border border-[#737780] pt-1 text-grayscale-950">
                                    {index + 1}
                                </div>
                                <div className="space-y-2">
                                    <h4 className="text-xl font-normal text-grayscale-950">
                                        {item.title}
                                    </h4>
                                    <p className="text-base font-normal text-grayscale-700">
                                        {item.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="flex items-center justify-start gap-4">
                        <RegisterButton
                            title={t('seller-onboarding-start-registration')}
                            className="mx-4 flex-grow md:mx-0 md:w-[440px] md:flex-grow-0"
                        />
                    </div>
                </div>

                <div className="hidden md:block">
                    <img src="/landing/register.png" alt="register" />
                </div>
            </ContainerPrimary>
        </div>
    )
}
