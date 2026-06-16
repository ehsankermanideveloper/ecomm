import { ReactNode } from 'react'
import ContainerPrimary from '@/components/containers/primary'
import { getTranslations } from 'next-intl/server'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import LayoutMobile from '../mobileLayout'
import policyData from './policyData'

export default async function Policy({ locale }: { locale: string }) {
    const data = policyData[locale as keyof typeof policyData]
    const t = await getTranslations({ locale })

    // Map of heading positions to IDs (matching original behavior)
    const headingIds = ['privacy', 'delivery', 'return', 'cancellation']
    let headingIndex = 0

    // Custom components for Markdown to add IDs to headings
    const components = {
        h3: ({ children }: { children?: ReactNode }) => {
            const id = headingIds[headingIndex] || `heading-${headingIndex}`
            headingIndex++
            return <h3 id={id}>{children}</h3>
        },
    }

    return (
        <LayoutMobile title={t('policy')} backUrl="/">
            <ContainerPrimary className="relative space-y-5 lg:py-14">
                <div className="markdown rounded-lg lg:p-7 lg:shadow-xl">
                    <Markdown
                        remarkPlugins={[remarkGfm]}
                        components={components}
                    >
                        {data}
                    </Markdown>
                </div>
            </ContainerPrimary>
        </LayoutMobile>
    )
}
