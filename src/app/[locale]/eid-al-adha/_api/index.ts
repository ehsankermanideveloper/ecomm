import { getCustomerCityIdFromServerCookies } from '@/feature/customerCity/cookie.server'
import { Locale } from '@/i18n/routing'
import { Response } from '@/queries/types'
import { getLocale } from 'next-intl/server'
import type { FestivalWidgets } from './type'

const apiUrl = process.env.NEXT_PUBLIC_API_URL
const WIDGETS_REVALIDATE_SECONDS = 5 * 60

export const widgetsApi = async (): Promise<Response<FestivalWidgets[]>> => {
    const effectiveSortCityId = getCustomerCityIdFromServerCookies()
    const sortCityParam = effectiveSortCityId
        ? `?sortCityId=${encodeURIComponent(effectiveSortCityId)}`
        : ''
    const locale = (await getLocale()) as Locale
    return await fetch(`${apiUrl}/v1/market/widgets/festival`, {
        headers: {
            'Accept-Language': locale,
        },
        ...(effectiveSortCityId
            ? { cache: 'no-store' }
            : { next: { revalidate: WIDGETS_REVALIDATE_SECONDS } }),
    } as RequestInit).then((res) => res.json())
}
