import createMiddleware from 'next-intl/middleware'
import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server'
import { NextRequest, NextResponse } from 'next/server'
import { localePrefix, defaultLocale, locales, pathnames } from './config'

const intlMiddleware = createMiddleware({
    defaultLocale,
    locales,
    localePrefix,
    pathnames,
})

const isProtectedRoute = createRouteMatcher(['/dashboard(.*)', '/forum(.*)'])

export default clerkMiddleware(async (auth, req) => {
    if (isProtectedRoute(req)) auth().protect()

    return intlMiddleware(req)
})

export const config = {
    matcher: [
        // Enable a redirect to a matching locale at the root
        '/',

        // Set a cookie to remember the previous locale for
        // all requests that have a locale prefix
        `/(de|en|ar)/:path*`,

        // Enable redirects that add missing locales
        // (e.g. `/pathnames` -> `/en/pathnames`)
        '/((?!_next|_vercel|.*\\..*).*)',
    ],
}
