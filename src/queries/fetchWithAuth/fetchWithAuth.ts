'use client'
import { logout, refreshToken } from '@/redux/auth/authSlice'
import { getSession } from '@/utils/session'

const apiUrl = process.env.NEXT_PUBLIC_API_URL

async function fetchWithAuth(
    url: string,
    options: RequestInit = {}
): Promise<Response> {
    // Lazily import the store to avoid circular dependency
    const { store } = await import('@/redux/store')

    // const state = store.getState()
    // const accessToken = state.auth.accessToken
    const token = await getSession()
    const accessToken = token.accessToken
    const headers = new Headers(options.headers || {})
    // headers.set('Content-Type', 'application/json')

    if (accessToken) {
        headers.set('Authorization', `Bearer ${accessToken}`)
    }
    // Clone the options object to avoid modifying the original
    const optionsWithAuth = {
        ...options,
        headers,
    }

    let response = await fetch(apiUrl + url, optionsWithAuth)

    if (response.status === 401) {
        // Refresh token if the response is unauthorized
        const resultAction = await store.dispatch(refreshToken())

        if (refreshToken.fulfilled.match(resultAction)) {
            const newAccessToken = resultAction.payload

            // Retry the original request with the new token
            headers.set('Authorization', `Bearer ${newAccessToken}`)
            optionsWithAuth.headers = headers
            response = await fetch(apiUrl + url, optionsWithAuth)
        } else {
            // Handle failed token refresh by logging out
            await store.dispatch(logout())
        }
    }

    return response
}

export async function fetchWithoutAuth(
    url: string,
    options: RequestInit = {}
): Promise<Response> {
    const headers = new Headers(options.headers || {})

    const optionsWithAuth = {
        ...options,
        headers,
    }

    let response = await fetch(apiUrl + url, optionsWithAuth)

    return response
}

export default fetchWithAuth
