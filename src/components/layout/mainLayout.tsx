import { Locale } from '@/i18n/routing'
import { MenuTreeCategoriesItemType } from '@/queries/categories/useMegaCategories'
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
    categoryTree: MenuTreeCategoriesItemType[]
}

const MainLayout: FC<MainLayoutProps> = async ({
    children,
    locale,
    className,
    categoryTree,
}) => {
    const supportData: Response<SupportResult> = await fetchWithAuth(
        '/v1/settings/support'
    ).then((r) => r.json())

    return (
        <>
            <div className={className}>
                <Header categoryTree={categoryTree} locale={locale} />
                <div className="pb-20 lg:min-h-[calc(100vh-400px)] lg:pb-0">
                    {children}
                </div>
                <footer>
                    <Footer supportData={supportData?.result} />
                </footer>
            </div>

        </>
    )
}
export default MainLayout
