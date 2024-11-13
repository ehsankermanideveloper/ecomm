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
    // '/dashboard': '/dashboard',
    // '/dashboard/addresses': {
    //     en: '/dashboard/addresses',
    //     fa: '/fa/dashboard/addresses',
    //     da: '/da/dashboard/addresses',
    // },
    // '/dashboard/ecomm-plus': {
    //     en: '/dashboard/ecomm-plus',
    //     fa: '/fa/dashboard/ecomm-plus',
    //     da: '/da/dashboard/ecomm-plus',
    // },
    // '/dashboard/notifications': {
    //     en: '/dashboard/notifications',
    //     fa: '/fa/dashboard/notifications',
    //     da: '/da/dashboard/notifications',
    // },
    // '/dashboard/order': {
    //     en: '/dashboard/order',
    //     fa: '/fa/dashboard/order',
    //     da: '/da/dashboard/order',
    // },
    // '/dashboard/profile': {
    //     en: '/dashboard/profile',
    //     fa: '/fa/dashboard/profile',
    //     da: '/da/dashboard/profile',
    // },
    // '/dashboard/reviews': {
    //     en: '/dashboard/reviews',
    //     fa: '/fa/dashboard/reviews',
    //     da: '/da/dashboard/reviews',
    // },
    // '/dashboard/tickets': {
    //     en: '/dashboard/tickets',
    //     fa: '/fa/dashboard/tickets',
    //     da: '/da/dashboard/tickets',
    // },
}

export const localePrefix: LocalePrefix<typeof locales> = 'always'

export const port = process.env.PORT || 3000
export const host = process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : `http://localhost:${port}`
