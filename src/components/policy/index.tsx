'use client'
import ContainerPrimary from '@/components/containers/primary'
import { useLocale } from 'next-intl'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import HeaderMobile from '../mobileLayout/headerMobile'
import './policy.css'
import policyData from './policyData'

export default function Policy() {
    const locale = useLocale() as keyof typeof policyData
    const data = policyData[locale]
    const headerTitle = { en: 'Policy', 'fa-AF': 'پالیسی', ps: 'تګلاره' }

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
