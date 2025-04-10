import createMiddleware from 'next-intl/middleware'
import { NextRequest, NextResponse } from 'next/server'
import { defaultLocale, locales } from './config'
import { Locale, routing } from './i18n/routing'

const intlMiddleware = createMiddleware(routing)

export default async function middleware(request: NextRequest) {
    try {
        const pathname = request.nextUrl.pathname
        const pathnameLocale = pathname.split(
            '/'
        )[1] as (typeof locales)[number]

        const lang = (request.cookies.get('NEXT_LOCALE')?.value ||
            defaultLocale) as Locale
        request.headers.set('accept-language', lang)

        const accessToken = request.cookies.get('accessToken')?.value
        if (!accessToken && pathname.includes(`/dashboard`)) {
            return NextResponse.redirect(new URL(`/${lang}/auth`, request.url))
        }

        if (!pathnameLocale || !locales.includes(pathnameLocale)) {
            return NextResponse.redirect(
                new URL(`/${lang}${pathname}`, request.url)
            )
        }

        return intlMiddleware(request)
    } catch (error) {
        console.error('Middleware error:', error)
        return NextResponse.redirect(
            new URL(`/${defaultLocale}/error`, request.url)
        )
    }
}

export const config = {
    matcher: [
        '/',
        '/[a-z]{2,}/:path*',
        '/dashboard/:path*',
        '/((?!_next|_vercel|api|.*..*).*)',
    ],
}
