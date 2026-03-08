import { defaultLocale } from '@/config'
import { Locale } from '@/i18n/routing'
import { clearSession, getSession } from '@/utils/session'
import Cookies from 'js-cookie'
import * as Sentry from '@sentry/nextjs'
import { refetchToken } from '../user/useUserData'

const apiUrl = process.env.NEXT_PUBLIC_API_URL

/** Thrown when the API request fails due to network (e.g. timeout, offline). */
export class NetworkError extends Error {
    constructor(
        message: string,
        public readonly cause?: unknown
    ) {
        super(message)
        this.name = 'NetworkError'
    }
}

async function doFetch(
    url: string,
    options: RequestInit
): Promise<Response> {
    try {
        return await fetch(apiUrl + url, options)
    } catch (err) {
        const message =
            err instanceof Error ? err.message : 'اتصال به سرور برقرار نشد.'
        Sentry.captureException(err, {
            tags: { url: apiUrl + url },
            extra: { cause: err },
        })
        throw new NetworkError(message, err)
    }
}

export default async function fetchWithAuth(
    url: string,
    options: RequestInit = {}
): Promise<Response> {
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

    let response = await doFetch(url, optionsWithAuth)

    if (response.status === 401) {
        const result = await refetchToken()

        if (result) {
            const newAccessToken = result

            headers.set('authorization', `Bearer ${newAccessToken}`)
            optionsWithAuth.headers = headers
            response = await doFetch(url, optionsWithAuth)
        } else {
            await clearSession()
            if (typeof window !== 'undefined') {
                const { getStore } = await import('@/redux/lib/store')
                const { clearAuth } = await import('@/redux/auth/authSlice')
                getStore().dispatch(clearAuth())
            }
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
