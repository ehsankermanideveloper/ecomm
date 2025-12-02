import { defaultLocale } from '@/config'
import { Locale } from '@/i18n/routing'
import { logout, refreshToken } from '@/redux/auth/authSlice'
import { getSession } from '@/utils/session'
import Cookies from 'js-cookie'

const apiUrl = process.env.NEXT_PUBLIC_API_URL

export default async function fetchWithAuth(
    url: string,
    options: RequestInit = {}
): Promise<Response> {
    const { store } = await import('@/redux/store')

    const language = (Cookies.get('NEXT_LOCALE') || defaultLocale) as Locale

    const token = await getSession()
    const accessToken = token.accessToken
    const headers = new Headers(options.headers || {})

    if (accessToken) {
        headers.set('authorization', `Bearer ${accessToken}`)
    }

    if (language) {
        headers.set('Accept-Language', language)
    }
    const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone
    if (timezone) {
        headers.set('x-timezone', timezone)
    }
    const optionsWithAuth = {
        ...options,
        headers,
    }

    let response = await fetch(apiUrl + url, optionsWithAuth)

    if (response.status === 401) {
        const resultAction = await store.dispatch(refreshToken())

        if (refreshToken.fulfilled.match(resultAction)) {
            const newAccessToken = resultAction.payload

            headers.set('authorization', `Bearer ${newAccessToken}`)
            optionsWithAuth.headers = headers
            response = await fetch(apiUrl + url, optionsWithAuth)
        } else {
            await store.dispatch(logout())
        }
    }

    return response
}
