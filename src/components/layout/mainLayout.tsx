import { type FC, type ReactNode } from 'react'
import Footer from '../footer'
import Header from '../headers/header'
import { Locale } from '@/i18n/routing'

interface MainLayoutProps {
    children: ReactNode
    className?: string
    locale: Locale
}

const MainLayout: FC<MainLayoutProps> = ({ children, locale, className }) => {
    return (
        <div className={`relative ${className}`}>
            <Suspense fallback={<div>loading....</div>}>
                <Header />
            </Suspense>

            <div className="lg:min-h-screen pb-20 lg:pb-0">{children}</div>
            <Footer />
        </div>
    )
}
export default MainLayout
