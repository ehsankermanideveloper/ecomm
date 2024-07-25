const baseUrl =
    process.env.NEXT_PUBLIC_API_URL || 'https://ecomm-api.liara.run/api/v1'

export default async (
    url: string | URL | globalThis.Request,
    init?: RequestInit
) => {
    return await fetch(`${baseUrl}${url}`, init).then((r) => r.json())
}
