import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { defaultLocale, locales } from './config'
import { Locale } from './i18n/routing'

const protectedRoutes = ['/profile', '/dashboard', '/orders','/cart/address' , '/delivery' , '/payment','/checkout']

export function middleware(request: NextRequest) {
    const pathname = request.nextUrl.pathname
    const parts = pathname.split('/').filter(Boolean) 
    const pathnameLocale = parts[0] as (typeof locales)[number] | undefined
    const restPath = '/' + parts.slice(1).join('/') 

    const lang = (request.cookies.get('NEXT_LOCALE')?.value ||
        defaultLocale) as Locale
    request.headers.set('accept-language', lang)

    const accessToken = request.cookies.get('accessToken')?.value

    if (protectedRoutes.some((route) => restPath.startsWith(route))) {
        if (!accessToken) {
            return NextResponse.redirect(new URL(`/${lang}/`, request.url))
        }
    }

  

    return NextResponse.next()
}

export const matcher = ['/((?!_next|_vercel|api|.*\\..*).*)']
