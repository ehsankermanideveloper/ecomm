const baseUrl =
    process.env.NEXT_PUBLIC_API_URL || 'https://ecomm-api.liara.run/api/v1'

import { logout, refreshToken } from '@/redux/auth/authSlice'
import store from '@/redux/store'

async function fetchWithAuth(
    url: string,
    options: RequestInit = {}
): Promise<Response> {
    const apiUrl = baseUrl + url
    const state = store.getState()
    const accessToken = state.auth.accessToken
    const headers = new Headers(options.headers || {})
    headers.set('Content-Type', 'application/json')
    if (accessToken) {
        headers.set('Authorization', `Bearer ${accessToken}`)
    }

    // Clone the options object to avoid modifying the original
    const optionsWithAuth = {
        ...options,
        headers,
    }

    let response = await fetch(apiUrl, optionsWithAuth)

    if (response.status === 401) {
        // Refresh token if the response is unauthorized
        const resultAction = await store.dispatch(refreshToken())
        console.log({ resultAction, refreshToken })

        if (refreshToken.fulfilled.match(resultAction)) {
            const newAccessToken = resultAction.payload

            // Retry the original request with the new token
            headers.set('Authorization', `Bearer ${newAccessToken}`)
            optionsWithAuth.headers = headers
            response = await fetch(apiUrl, optionsWithAuth)
        } else {
            // Handle failed token refresh by logging out
            await store.dispatch(logout())
        }
    }

    return response
}

export default fetchWithAuth
