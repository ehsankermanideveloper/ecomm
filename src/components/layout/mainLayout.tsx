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
    // Fetch in parallel and cache global (non per-user) settings so the
    // document is not blocked on sequential, uncached upstream calls.
    // Falls back to empty data instead of throwing so this layout can be
    // statically prerendered (build/ISR) even if the API is unreachable.
    const [supportData, categoryTree]: [
        Response<SupportResult> | undefined,
        Response<MenuTreeCategoriesItemType[]> | undefined,
    ] = await Promise.all([
        fetchWithAuth(
            '/v1/settings/support',
            {
                next: { revalidate: 60 * 60, tags: ['support'] },
            } as RequestInit,
            locale
        )
            .then((r) => r.json() as Promise<Response<SupportResult>>)
            .catch((error) => {
                console.error('Error fetching support data:', error)
                return undefined
            }),
        getCategoryTree(locale).catch((error) => {
            console.error('Error fetching category tree:', error)
            return undefined
        }),
    ])

    return (
        <>
            <div className={className}>
                <Header
                    categoryTree={categoryTree?.result ?? []}
                    locale={locale}
                />
                <main
                    id="main-content"
                    className="lg:min-h-[calc(100vh-400px)]"
                >
                    {children}
                </main>
                <footer id="site-footer">
                    <Footer supportData={supportData?.result} />
                </footer>
            </div>
        </>
    )
}
export default MainLayout
