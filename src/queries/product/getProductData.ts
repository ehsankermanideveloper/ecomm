import { Locale } from '@/i18n/routing'
import { GetProductBySlugResult } from '@/queries/product/useProductData'
import { Response } from '@/queries/types'

const apiBase = process.env.NEXT_PUBLIC_API_URL

export async function getProductData({
    slug,
    locale,
}: {
    slug: string
    locale: Locale
}): Promise<Response<GetProductBySlugResult>> {
    const headers = new Headers()
    // headers.set('Accept-Language', locale)

    try {
        const res = await fetch(`${apiBase}/v1/market/product/by-slug/${slug}`, {
            headers,
            next: { revalidate: 60 * 60, tags: ['product'] },
        })

        if (res.status === 404) return { success: false, result: undefined }

        const contentType = res.headers.get('content-type')
        if (!contentType || !contentType.includes('application/json')) {
            return { success: false, result: undefined }
        }

        return res.json()
    } catch {
        return { success: false, result: undefined }
    }
}
