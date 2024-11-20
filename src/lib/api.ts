import Cookies from 'js-cookie'

const baseUrl = process.env.NEXT_PUBLIC_API_URL

export default async function (
    url: string | URL | globalThis.Request,
    init?: RequestInit
) {
    const language = Cookies.get('NEXT_LOCALE') || 'en'
    const headers = new Headers()
    headers.set('Accept-Language', language)
    return await fetch(`${baseUrl}${url}`, init).then((r) => r.json())
}
