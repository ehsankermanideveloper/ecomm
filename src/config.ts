import { Pathnames, LocalePrefix } from 'next-intl/routing'

export const defaultLocale = 'en' as const

export const locales = ['en', 'fa', 'da'] as const

export const pathnames: Pathnames<typeof locales> = {
    '/': '/',
    '/pathnames': {
        en: '/pathnames',
        fa: '/pathnames',
        da: '/pathnames',
    },
    '/product': {
        en: '/product',
        fa: '/product',
        da: '/product',
    },
    '/welcome': {
        en: '/welcome',
        fa: '/welcome',
        da: '/welcome',
    },
    '/search': {
        en: '/search',
        fa: '/search',
        da: '/search',
    },
}

export const localePrefix: LocalePrefix<typeof locales> = 'always'

export const port = process.env.PORT || 3000
export const host = process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : `http://localhost:${port}`
