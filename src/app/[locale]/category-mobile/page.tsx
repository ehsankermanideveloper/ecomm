import CategoryPage from '@/components/categories/mobile/CategoryPage'
import { Locale, routing } from '@/i18n/routing'
import { getCategoryTree } from '@/queries/categories/useMegaCategories'

export const revalidate = 24 * 60 * 60 // 24 hours ISR

const apiBase = process.env.NEXT_PUBLIC_API_URL

/* -----------------------------------------------------
   SSG برای تمامی زبان‌ها
----------------------------------------------------- */
export async function generateStaticParams() {
    return routing?.locales?.map((locale) => ({ locale }))
}

/* -----------------------------------------------------
   صفحه اصلی
----------------------------------------------------- */
export default async function Page({ params }: { params: { locale: string } }) {
    const { locale } = params

    const categories = await getCategoryTree(locale as Locale)

    return <CategoryPage categories={categories?.result ?? []} />
}
