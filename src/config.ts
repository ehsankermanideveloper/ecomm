import { LocalePrefix } from 'next-intl/routing'

export const defaultLocale = process.env.NEXT_PUBLIC_DEFAULT_LOCALE as
    | 'en'
    | 'fa-AF'
    | 'ps'

export const locales = ['fa-AF', 'en', 'ps'] as const

export const protectedRoutes = [
    '/profile',
    '/dashboard',
    '/dashboard/*',
    '/orders',
    '/checkout',
]

// export const localePrefix: LocalePrefix<typeof locales> = 'always'

export const port = process.env.PORT || 3000
export const host = process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : `http://localhost:${port}`
