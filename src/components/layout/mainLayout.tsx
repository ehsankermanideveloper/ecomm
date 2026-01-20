import { type FC, type ReactNode } from 'react'
import Footer from '../footer'
import Header from '../headers/header'
import { Locale } from '@/i18n/routing'
import { MenuTreeCategoriesItemType } from '@/queries/categories/useMegaCategories'

interface MainLayoutProps {
    children: ReactNode
    className?: string
    locale: Locale
    categoryTree: MenuTreeCategoriesItemType[]
}

const MainLayout: FC<MainLayoutProps> = ({
    children,
    categoryTree,
    locale,
    className,
}) => {
    return (
        <div className={className}>
            <Header categoryTree={categoryTree} locale={locale} />
            <div className="pb-20 lg:min-h-[calc(100vh-400px)] lg:pb-0">
                {children}
            </div>
            <footer>
                <Footer />
            </footer>
        </div>
    )
}
export default MainLayout
