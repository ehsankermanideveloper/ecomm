import createMiddleware from 'next-intl/middleware'
import { NextRequest, NextResponse, userAgent } from 'next/server'
import enMessages from '../messages/en.json'
import faAFMessages from '../messages/fa-AF.json'
import psMessages from '../messages/ps.json'
import { defaultLocale, locales, protectedRoutes } from './config'
import type { Locale } from './i18n/routing'
import { routing } from './i18n/routing'

const intlMiddleware = createMiddleware(routing)
const apiBase = process.env.NEXT_PUBLIC_API_URL
const site = 'https://4sough.com'

function stripLocalePrefix(pathname: string) {
    const parts = pathname.split('/').filter(Boolean)
    if (
        parts.length &&
        (locales as readonly string[]).includes(parts[0] as Locale)
    ) {
        const stripped = '/' + parts.slice(1).join('/')
        return stripped === '' ? '/' : stripped
    }
    return pathname
}

export default async function middleware(req: NextRequest) {
    const { search } = req.nextUrl
    const ua = userAgent(req)
    const deviceType = ua.device.type // 'mobile' | 'tablet' | undefined
    const isMobile = deviceType === 'mobile' || deviceType === 'tablet'
    const deviceHeaderValue = isMobile ? 'mobile' : 'desktop'

    const nakedPath = stripLocalePrefix(req.nextUrl.pathname)

    const needsAuth = protectedRoutes.some(
        (r) => nakedPath === r || nakedPath.startsWith(r + '/')
    )
    const hasToken = Boolean(req.cookies.get('accessToken')?.value)

    if (needsAuth && !hasToken) {
        const lang = (req.cookies.get('NEXT_LOCALE')?.value ||
            defaultLocale) as Locale
        const dest = lang === defaultLocale ? '/' : `/${lang}/`
        return NextResponse.redirect(new URL(dest, req.url))
    }

    const lang = (req.cookies.get('NEXT_LOCALE')?.value ||
        defaultLocale) as Locale

    let messages
    switch (lang) {
        case 'en':
            messages = enMessages
            break
        case 'fa-AF':
            messages = faAFMessages
            break
        case 'ps':
            messages = psMessages
            break
        default:
            messages = enMessages
    }

    const isRTL = lang !== 'en'
    const htmlLang = lang === 'en' ? 'en' : lang === 'ps' ? 'ps' : 'fa'
    const dir = isRTL ? 'rtl' : 'ltr'
    const homeHref = lang === defaultLocale ? '/' : `/${lang}/`

    const productMatch = nakedPath.match(/^\/product\/([^/]+)$/)

    if (productMatch) {
        const rawSlug = productMatch[1]
        try {
            const slug = decodeURIComponent(rawSlug)
            const res = await fetch(
                `${apiBase}/v1/market/product/by-slug/${encodeURIComponent(slug)}`,
                {
                    method: 'GET',
                    headers: {
                        // 'accept-language': 'fa-AF',
                        'content-type': 'application/json',
                    },
                    cache: 'no-store',
                }
            )

            if (res.status === 410 || res.status === 404) {
                const is410 = res.status === 410
                const prefix = is410 ? 'product-deleted' : 'product-not-found'
                const color = is410 ? '#F25046' : '#3C44FF'

                return new NextResponse(
                    `<!DOCTYPE html>
                    <html lang="${htmlLang}" dir="${dir}">
                    <head>
                        <meta charset="UTF-8">
                        <title>${(messages as any)[`${prefix}-title`]}</title>
                        <meta name="robots" content="noindex">
                        <style>
                            body { font-family: system-ui, -apple-system, sans-serif; display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100vh; margin: 0; background: #f9fafb; color: #1f2937; }
                            h1 { font-size: 4rem; margin: 0; font-weight: 800; color: ${color}; }
                            h2 { font-size: 1.5rem; margin: 1rem 0; }
                            p { color: #0B0B0B; margin-bottom: 2rem; }
                            a { background: #3C44FF; color: white; text-decoration: none; padding: 0.75rem 1.5rem; border-radius: 0.5rem; font-weight: 500; transition: background 0.2s; }
                            a:hover { background: #2563eb; }
                        </style>
                    </head>
                    <body>
                        <h1>${(messages as any)[`${prefix}-h1`]}</h1>
                        <h2>${(messages as any)[`${prefix}-h2`]}</h2>
                        <p>${(messages as any)[`${prefix}-p`]}</p>
                        <a href="${homeHref}">${(messages as any)[`${prefix}-a`]}</a>
                    </body>
                    </html>`,
                    {
                        status: res.status,
                        headers: { 'Content-Type': 'text/html; charset=utf-8' },
                    }
                )
            }
        } catch (error) {
            console.error('Middleware fetch error:', error)
        }
    }

    const intlRes = intlMiddleware(req)

    const alternateLinks = [
        `<${site}${nakedPath}${search}>; rel="alternate"; hreflang="fa-AF"`,
        `<${site}/ps${nakedPath}${search}>; rel="alternate"; hreflang="ps-AF"`,
        `<${site}/en${nakedPath}${search}>; rel="alternate"; hreflang="en-AF"`,
        `<${site}${nakedPath}${search}>; rel="alternate"; hreflang="x-default"`,
    ]

    intlRes.headers.set('Link', alternateLinks.join(', '))
    intlRes.headers.set('x-device', deviceHeaderValue)
    intlRes.headers.set('x-pathname', req?.nextUrl?.pathname)
    return intlRes
}

export const config = {
    matcher: [
        // '/((?!api|trpc|_next|robots.txt|_vercel|.*(?:css|webp|jpg|png|jpeg|svg|gif|mp4|xml|ico|json)).*)',
        // '/((?!api|_next|.*\\..*).*)',
        '/((?!api|_next|static|favicon.ico|robots.txt|.well-known/apple-developer-merchantid-domain-association.txt|.*\\.(?:css|webp|jpg|png|jpeg|svg|gif|mp4|xml|ico|json)$).*)',
    ],
}
