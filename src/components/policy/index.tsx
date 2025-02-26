'use client'
import ContainerPrimary from '@/components/containers/primary'
import { useLocale } from 'next-intl'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import HeaderMobile from '../mobileLayout/headerMobile'
import policyData from './policyData'
import { useEffect } from 'react'

export default function Policy() {
    const locale = useLocale() as keyof typeof policyData
    const data = policyData[locale]
    const headerTitle = { en: 'Policy', 'fa-AF': 'پالیسی', ps: 'تګلاره' }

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
        <>
            <HeaderMobile
                title={headerTitle[locale]}
                className="lg:hidden"
                // component={
                //     <Modal2
                //         trigger={
                //             <button type="button">
                //                 <HambergerMenu size="32" />
                //             </button>
                //         }
                //         component={''}
                //         modalName=""
                //     />
                // }
            />

            <ContainerPrimary className="relative space-y-5 lg:py-14">
                <div className="markdown rounded-lg lg:p-7 lg:shadow-xl">
                    <Markdown remarkPlugins={[remarkGfm]}>{data}</Markdown>
                </div>
            </ContainerPrimary>
        </>
    )
}
