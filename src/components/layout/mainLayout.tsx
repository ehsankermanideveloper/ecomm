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
        <div className={`relative overflow-y-auto h-full` } >
            <Header locale={locale} />
            <div className="min-h-screen pb-24 lg:pb-0">{children}</div>
            <footer>
                <Footer />
            </footer>
        </div>
    )
}
export default MainLayout
