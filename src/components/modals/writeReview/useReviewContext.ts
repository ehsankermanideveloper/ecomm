'use client'

import type { Locale } from '@/i18n/routing'
import { useQuery } from '@tanstack/react-query'
import { useLocale } from 'next-intl'
import fetchWithAuth from '@/queries/fetchWithAuth/fetchWithAuth'
import type { Response } from '@/queries/types'
import type { ReviewContextResult } from './types'


export async function getReviewContext(
    productInstanceSlug: string,
    locale: Locale
): Promise<Response<ReviewContextResult>> {
    try {
        const res = await fetchWithAuth(
            `/v1/market/product/review-context/${productInstanceSlug}`,
            { method: 'GET' },
            locale
        )

        if (!res.ok) {
            return { success: false, result: undefined }
        }

        const contentType = res.headers.get('content-type')
        if (!contentType?.includes('application/json')) {
            return { success: false, result: undefined }
        }

        return res.json()
    } catch {
        return { success: false, result: undefined }
    }
}

type UseReviewContextOptions = {
    slug: string
    enabled?: boolean
}

export default function useReviewContext({
    slug,
    enabled = true,
}: UseReviewContextOptions) {
    const locale = useLocale() as Locale

    return useQuery({
        queryKey: ['review-context', slug, locale],
        queryFn: () => getReviewContext(slug, locale),
        enabled: enabled && Boolean(slug),
    })
}
    