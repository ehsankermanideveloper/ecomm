import { Locale } from '@/i18n/routing'
import {
    getCategoryTree,
    MenuTreeCategoriesItemType,
} from '@/queries/categories/useMegaCategories'
import fetchWithAuth from '@/queries/fetchWithAuth/fetchWithAuth'
import { SupportResult } from '@/queries/settings/useSupport'
import { Response } from '@/queries/types'
import { type FC, type ReactNode } from 'react'
import Footer from '../footer'
import Header from '../headers/header'

interface MainLayoutProps {
    children: ReactNode
    className?: string
    locale: Locale
}

const MainLayout: FC<MainLayoutProps> = async ({
    children,
    locale,
    className,
}) => {
    const supportData: Response<SupportResult> = await fetchWithAuth(
        '/v1/settings/support',
        {},
        locale
    ).then((r) => r.json())

    const categoryTree = await getCategoryTree(locale)

    return (
        <>
            <div className={className}>
                <Header
                    categoryTree={categoryTree?.result ?? []}
                    locale={locale}
                />
                <div className="lg:min-h-[calc(100vh-400px)]">{children}</div>
                <footer id="site-footer">
                    <Footer supportData={supportData?.result} />
                </footer>
            </div>
        </>
    )
}
export default MainLayout
