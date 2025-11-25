import { NextRequest, NextResponse } from 'next/server'
import createMiddleware from 'next-intl/middleware'
import { routing } from './i18n/routing'
import type { Locale } from './i18n/routing'
import { defaultLocale, locales, protectedRoutes } from './config'

const intlMiddleware = createMiddleware(routing)
const apiBase = process.env.NEXT_PUBLIC_API_URL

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

    const productMatch = nakedPath.match(/^\/product\/([^/]+)$/)

    if (productMatch) {
        const slug = productMatch[1]

        try {
            const res = await fetch(
                `${apiBase}/v1/market/product/by-slug/${slug}`,
                {
                    method: 'GET',
                    headers: {
                        'accept-language': 'fa-AF',
                        'content-type': 'application/json',
                    },
                    cache: 'no-store',
                }
            )

            if (res.status === 410) {
                return new NextResponse(
                    `<!DOCTYPE html>
                    <html lang="fa" dir="rtl">
                    <head>
                        <meta charset="UTF-8">
                        <title>410 - محصول ناموجود</title>
                        <meta name="robots" content="noindex">
                        <style>
                            body { font-family: system-ui, -apple-system, sans-serif; display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100vh; margin: 0; background: #f9fafb; color: #1f2937; }
                            h1 { font-size: 4rem; margin: 0; font-weight: 800; color: #DF5D54; }
                            h2 { font-size: 1.5rem; margin: 1rem 0; }
                            p { color: #2F3237; margin-bottom: 2rem; }
                            a { background: #3570DB; color: white; text-decoration: none; padding: 0.75rem 1.5rem; border-radius: 0.5rem; font-weight: 500; transition: background 0.2s; }
                            a:hover { background: #2563eb; }
                        </style>
                    </head>
                    <body>
                        <h1>410</h1>
                        <h2>محصول مورد نظر حذف شده است</h2>
                        <p>این محصول دیگر در دسترس نیست و به صورت دائمی حذف شده است.</p>
                        <a href="/">بازگشت به صفحه اصلی</a>
                    </body>
                    </html>`,
                    {
                        status: 410,
                        headers: {
                            'Content-Type': 'text/html; charset=utf-8',
                        },
                    }
                )
            }

            if (res.status === 404) {
                return new NextResponse(
                    `<!DOCTYPE html>
                    <html lang="fa" dir="rtl">
                    <head>
                        <meta charset="UTF-8">
                        <title>404 - محصول یافت نشد</title>
                        <meta name="robots" content="noindex">
                        <style>
                            body { font-family: system-ui, -apple-system, sans-serif; display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100vh; margin: 0; background: #f9fafb; color: #1f2937; }
                            h1 { font-size: 4rem; margin: 0; font-weight: 800; color: #3570DB; }
                            h2 { font-size: 1.5rem; margin: 1rem 0; }
                            p { color: #2F3237; margin-bottom: 2rem; }
                            a { background: #3570DB; color: white; text-decoration: none; padding: 0.75rem 1.5rem; border-radius: 0.5rem; font-weight: 500; transition: background 0.2s; }
                            a:hover { background: #2563eb; }
                        </style>
                    </head>
                    <body>
                        <h1>404</h1>
                        <h2>محصول مورد نظر پیدا نشد</h2>
                        <p>متاسفانه محصولی با این مشخصات در فروشگاه یافت نشد.</p>
                        <a href="/">بازگشت به صفحه اصلی</a>
                    </body>
                    </html>`,
                    {
                        status: 404,
                        headers: {
                            'Content-Type': 'text/html; charset=utf-8',
                        },
                    }
                )
            }
        } catch (error) {
            console.error('Middleware fetch error:', error)
            // Fall through to intlMiddleware if fetch fails, allowing standard error handling
        }
    }

    return intlMiddleware(req)
}

export const config = {
    matcher:
        '/((?!api|trpc|_next|_vercel|.*(?:css|webp|jpg|png|jpeg|svg|gif|mp4|xml|ico|json)).*)',
}
