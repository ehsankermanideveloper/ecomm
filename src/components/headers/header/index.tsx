import { headers } from 'next/headers'
import DesktopHeader from './DesktopHeader'
import MobileHeader from './MobileHeader'
import { Locale } from '@/i18n/routing'
import { MenuTreeCategoriesItemType } from '@/queries/categories/useMegaCategories'

export default function Header({
    locale,
    categoryTree,
}: {
    locale: Locale
    categoryTree: MenuTreeCategoriesItemType[]
}) {
    const pathname = headers().get('x-pathname') || ''

    if (pathname.includes('landing/seller')) {
        return null
    }

    return (
        <header id="site-header">
            <DesktopHeader locale={locale} categoryTree={categoryTree} />
            <MobileHeader pathname={pathname} />
        </header>
    )
}
