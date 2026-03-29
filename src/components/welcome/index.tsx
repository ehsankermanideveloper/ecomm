'use client'
import { useTranslations } from 'next-intl'
import React from 'react'
import LogoWithText from '../logo/logoWithText'

import { Button } from '../ui/button'
import Link from 'next/link'
import { useParams } from 'next/navigation'

export default function Welcome() {
    const { locale } = useParams()
    const t = useTranslations()

    return (
        <div className="fixed z-50 flex h-[100vh] w-full flex-col bg-[#E8F2FD]">
            <div className="m-auto flex h-full w-full flex-col gap-16 rounded-3xl bg-white px-8 py-10 lg:h-fit lg:max-w-[26.875rem]">
                <LogoWithText />
                <section className="flex flex-col justify-center gap-4">
                    <span className="text-3xl font-normal text-[#070707]">
                        <strong>{t('welcome-to')} E-</strong>Comme
                    </span>
                    <p className="text-lg font-normal text-[#4b737e]">
                        {t('welcome-description')}
                    </p>
                    <Link href={`/${locale}`}>
                        <Button className="float-right h-10 w-full rounded-[0.75rem] bg-primary-600 px-3 py-5 text-base font-semibold text-[#fff] lg:h-fit lg:px-7 lg:py-4 lg:text-lg">
                            Back to Chaharsough
                        </Button>
                    </Link>
                    <Link href={`/${locale}/dashboard/profile`}>
                        <span className="mx-auto cursor-pointer text-primary-600">
                            Completion of specifications
                        </span>
                    </Link>
                </section>
            </div>
        </div>
    )
}
