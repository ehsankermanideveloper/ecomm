import { NextRequest, NextResponse } from 'next/server'
import createMiddleware from 'next-intl/middleware'
import { routing } from './i18n/routing'
import type { Locale } from './i18n/routing'
import { defaultLocale, locales, protectedRoutes } from './config'

const intlMiddleware = createMiddleware(routing)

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

export default function middleware(req: NextRequest) {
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

    return intlMiddleware(req)
}

export const config = {
    matcher:
        '/((?!api|trpc|_next|_vercel|.*(?:css|webp|jpg|png|jpeg|svg|gif|mp4|xml|ico|json)).*)',
}
