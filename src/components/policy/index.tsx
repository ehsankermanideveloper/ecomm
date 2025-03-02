'use client'
import ContainerPrimary from '@/components/containers/primary'
import { useLocale, useTranslations } from 'next-intl'
import { useEffect } from 'react'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import LayoutMobile from '../mobileLayout'
import policyData from './policyData'

export default function Policy() {
    const locale = useLocale() as keyof typeof policyData
    const data = policyData[locale]
    const t = useTranslations()

    useEffect(() => {
        if (typeof window !== 'undefined') {
            const h3Tags = document.querySelectorAll('h3')

            h3Tags[0].id = 'privacy'
            h3Tags[1].id = 'delivery'
            h3Tags[2].id = 'return'
            h3Tags[3].id = 'cancellation'
        }
    }, [window])

    return (
        <LayoutMobile title={t('policy')} backUrl="/">
            <ContainerPrimary className="relative space-y-5 lg:py-14">
                <div className="markdown rounded-lg lg:p-7 lg:shadow-xl">
                    <Markdown remarkPlugins={[remarkGfm]}>{data}</Markdown>
                </div>
            </ContainerPrimary>
        </LayoutMobile>
    )
}
