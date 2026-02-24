import { Locale } from '@/i18n/routing'

import { clearSession, getSession } from '@/utils/session'
import Cookies from 'js-cookie'
import * as Sentry from '@sentry/nextjs'
import { refetchToken } from '../user/useUserData'

const apiUrl = process.env.NEXT_PUBLIC_API_URL+'/1'

export default async function fetchWithAuthWithoutTranslate(
    url: string,
    options: RequestInit = {}
): Promise<Response> {
    const { store } = await import('@/redux/store')

    const token = await getSession()
    const accessToken = token.accessToken
    const headers = new Headers(options.headers || {})

    if (accessToken) {
        headers.set('authorization', `Bearer ${accessToken}`)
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
        const result = await refetchToken()

        if (result) {
            const newAccessToken = result

            headers.set('authorization', `Bearer ${newAccessToken}`)
            optionsWithAuth.headers = headers
            response = await fetch(apiUrl + url, optionsWithAuth)
        } else {
            await clearSession()
        }
    }

    if (response.status > 403 || response.status >= 500) {
        const fullUrl = apiUrl + url
        const payload =
            typeof options.body === 'string'
                ? options.body
                : options.body != null
                  ? JSON.stringify(options.body)
                  : ''
        const responseClone = response.clone()
        let errorResult = ''
        try {
            errorResult = await responseClone.text()
        } catch {
            errorResult = '(failed to read response body)'
        }
        Sentry.captureException(
            new Error(`API error ${response.status}: ${fullUrl}`),
            {
                tags: {
                    url: fullUrl,
                    status: String(response.status),
                },
                extra: {
                    payload,
                    errorResult:
                        errorResult.length > 1000
                            ? errorResult.slice(0, 1000) + '…'
                            : errorResult,
                },
            }
        )
    }

    return response
}
