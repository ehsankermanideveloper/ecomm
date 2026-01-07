import { type FC, type ReactNode } from 'react'
import Footer from '../footer'
import Header from '../headers/header'
import { Locale } from '@/i18n/routing'
import fetchWithAuth from '@/queries/fetchWithAuth/fetchWithAuth'
import { Response } from '@/queries/types'
import { SupportResult } from '@/queries/settings/useSupport'

interface MainLayoutProps {
    children: ReactNode
    className?: string
    locale: Locale
}

const MainLayout: FC<MainLayoutProps> =async ({ children, locale, className }) => {
    
    const supportData:Response<SupportResult> =await fetchWithAuth('/v1/settings/support').then((r) => r.json())
    
    return (
        <div className={className} >
            <Header locale={locale} />
            <div className="lg:min-h-screen pb-20 lg:pb-0">{children}</div>
            <footer>
                <Footer supportData={supportData?.result} />
            </footer>
        </div>
    )
}
export default MainLayout
