import { logout, refreshToken } from '@/redux/auth/authSlice'
import { getSession } from '@/utils/session'

const apiUrl = process.env.NEXT_PUBLIC_API_URL

function getCookieValue(name: string) {
    const value = `; ${document.cookie}`
    const parts = value.split(`; ${name}=`)
    if (parts.length === 2) {
        return parts.pop().split(';').shift()
    }
    return null
}

export default async function fetchWithAuth(
    url: string,
    options: RequestInit = {}
): Promise<Response> {
    const { store } = await import('@/redux/store')

    const language = getCookieValue('NEXT_LOCALE') || 'en'

    // const state = store.getState()
    // const accessToken = state.auth.accessToken
    const token = await getSession()
    const accessToken = token.accessToken
    const headers = new Headers(options.headers || {})

    if (accessToken) {
        headers.set('Authorization', `Bearer ${accessToken}`)
    }
    headers.set('Accept-Language', language)
    const optionsWithAuth = {
        ...options,
        headers,
    }

    let response = await fetch(apiUrl + url, optionsWithAuth)

    if (response.status === 401) {
        const resultAction = await store.dispatch(refreshToken())

        if (refreshToken.fulfilled.match(resultAction)) {
            const newAccessToken = resultAction.payload

            headers.set('Authorization', `Bearer ${newAccessToken}`)
            optionsWithAuth.headers = headers
            response = await fetch(apiUrl + url, optionsWithAuth)
        } else {
            await store.dispatch(logout())
        }
    }

    return response
}
