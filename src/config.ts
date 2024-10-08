import { Pathnames, LocalePrefix } from 'next-intl/routing'

export const defaultLocale = 'en' as const

export const locales = ['en'] as const

export const pathnames: Pathnames<typeof locales> = {
    '/': '/',
    '/pathnames': {
        en: '/pathnames',
        // ar: '/pathnames',
    },
    '/product': {
        en: '/product',
        // ar: '/product',
    },
    '/welcome': {
        en: '/welcome',
        // ar: '/welcome',
    },
    // '/search': {
    //     en: '/search',
    //     // ar: '/search',
    // },
}

export const localePrefix: LocalePrefix<typeof locales> = 'always'

export const port = process.env.PORT || 3000
export const host = process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : `http://localhost:${port}`
