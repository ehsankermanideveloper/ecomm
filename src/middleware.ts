import createMiddleware from 'next-intl/middleware'
import { NextRequest, NextResponse, userAgent } from 'next/server'
import { middlewareMessages } from './middlewareMessages'
import { defaultLocale, locales, protectedRoutes } from './config'
import type { Locale } from './i18n/routing'
import { routing } from './i18n/routing'

const intlMiddleware = createMiddleware(routing)
const apiBase = process.env.NEXT_PUBLIC_API_URL
const site = 'https://4sough.com'

// Per-isolate, short-lived cache for the product existence check below, so
// repeated requests/navigations for the same slug within a few minutes
// don't each pay for a blocking round-trip to the backend. Cleared
// naturally whenever the edge isolate recycles.
const PRODUCT_STATUS_TTL_MS = 5 * 60 * 1000
const productStatusCache = new Map<
    string,
    { status: number; expiresAt: number }
>()

async function getProductStatus(slug: string): Promise<number | null> {
    const cached = productStatusCache.get(slug)
    if (cached && cached.expiresAt > Date.now()) {
        return cached.status
    }

    try {
        const res = await fetch(
            `${apiBase}/v1/market/product/by-slug/${encodeURIComponent(slug)}`,
            {
                method: 'GET',
                headers: { 'content-type': 'application/json' },
                cache: 'no-store',
            }
        )
        productStatusCache.set(slug, {
            status: res.status,
            expiresAt: Date.now() + PRODUCT_STATUS_TTL_MS,
        })
        return res.status
    } catch (error) {
        console.error('Middleware fetch error:', error)
        return null
    }
}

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

    const messages = middlewareMessages[lang] ?? middlewareMessages.en

    const isRTL = lang !== 'en'
    const htmlLang = lang === 'en' ? 'en' : lang === 'ps' ? 'ps' : 'fa'
    const dir = isRTL ? 'rtl' : 'ltr'
    const homeHref = lang === defaultLocale ? '/' : `/${lang}/`

    const productMatch = nakedPath.match(/^\/product\/([^/]+)$/)

    if (productMatch) {
        const slug = decodeURIComponent(productMatch[1])
        const status = await getProductStatus(slug)

        if (status === 410 || status === 404) {
            const is410 = status === 410
            const prefix = is410 ? 'product-deleted' : 'product-not-found'
            const color = is410 ? '#F25046' : '#3C44FF'

            return new NextResponse(
                `<!DOCTYPE html>
                    <html lang="${htmlLang}" dir="${dir}">
                    <head>
                        <meta charset="UTF-8">
                        <title>${messages[`${prefix}-title`]}</title>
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
                        <h1>${messages[`${prefix}-h1`]}</h1>
                        <h2>${messages[`${prefix}-h2`]}</h2>
                        <p>${messages[`${prefix}-p`]}</p>
                        <a href="${homeHref}">${messages[`${prefix}-a`]}</a>
                    </body>
                    </html>`,
                {
                    status,
                    headers: { 'Content-Type': 'text/html; charset=utf-8' },
                }
            )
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
