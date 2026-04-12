import CategoryPage from '@/components/categories/mobile/CategoryPage'
import { routing } from '@/i18n/routing'


export const revalidate = 24 * 60 * 60 // 24 hours ISR

const apiBase = process.env.NEXT_PUBLIC_API_URL

async function fetchCategoryTree(locale: string) {
    try {
        const res = await fetch(`${apiBase}/v1/categories/tree`, {
            headers: { 'Accept-Language': locale },
            next: { revalidate: 24 * 60 * 60 },
        })

        if (!res.ok) return []

        const data = await res.json()
        return data?.result || []
    } catch (error) {
        console.error('fetchCategoryTree error:', error)
        return []
    }
}

/* -----------------------------------------------------
   SSG برای تمامی زبان‌ها
----------------------------------------------------- */
export async function generateStaticParams() {
    return routing.locales.map((locale) => ({ locale }))
}

/* -----------------------------------------------------
   صفحه اصلی
----------------------------------------------------- */
export default async function Page({
    params,
}: {
    params: { locale: string }
}) {
    const { locale } = params

    const categories = await fetchCategoryTree(locale)

    return <CategoryPage categories={categories} />
}
