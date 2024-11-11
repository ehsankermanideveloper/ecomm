import createMiddleware from 'next-intl/middleware'
import { NextRequest, NextResponse } from 'next/server'
import { localePrefix, defaultLocale, locales, pathnames } from './config'

const intlMiddleware = createMiddleware({
    defaultLocale,
    locales,
    localePrefix,
    pathnames,
})

export default async function middleware(request: NextRequest) {
    try {
        const pathname = request.nextUrl.pathname
        const pathnameLocale = pathname.split(
            '/'
        )[1] as (typeof locales)[number]

        const currentLocale =
            pathnameLocale && locales.includes(pathnameLocale)
                ? pathnameLocale
                : defaultLocale

        if (pathnameLocale && !locales.includes(pathnameLocale)) {
            return NextResponse.redirect(
                new URL(`/${currentLocale}`, request.url)
            )
        }

        if (pathname.includes('/dashboard')) {
            const token = request.cookies.get('accessToken')?.value

            if (!token) {
                const loginUrl = new URL(`/${currentLocale}/auth`, request.url)
                loginUrl.searchParams.set(
                    'backUrl',
                    request.nextUrl.pathname.replace(`/${currentLocale}`, '')
                )
                return NextResponse.redirect(loginUrl)
            }

            try {
            } catch (error) {
                const loginUrl = new URL(`/${currentLocale}/auth`, request.url)
                loginUrl.searchParams.set('backUrl', request.nextUrl.pathname)
                return NextResponse.redirect(loginUrl)
            }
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
        '/((?!_next|_vercel|api|.*\\..*).*)',
    ],
}
