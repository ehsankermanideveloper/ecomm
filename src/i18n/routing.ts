import { createNavigation } from 'next-intl/navigation'
import { defineRouting } from 'next-intl/routing'

export const locales = ['en', 'fa', 'da'] as const

export const routing = defineRouting({
    locales,
    defaultLocale: 'en',
    pathnames: {
        '/': '/',
        '/auth': '/auth',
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
        '/cart': {
            en: '/cart',
            fa: '/cart',
            da: '/cart',
        },
        '/checkout/address': '/checkout/address',
        '/dashboard/order/current': '/dashboard/order/current',
        '/dashboard': {
            en: '/dashboard',
            fa: '/dashboard',
            da: '/dashboard',
        },
        '/dashboard/addresses': {
            en: '/dashboard/addresses',
            fa: '/dashboard/addresses',
            da: '/dashboard/addresses',
        },
        '/dashboard/ecomm-plus': {
            en: '/dashboard/ecomm-plus',
            fa: '/dashboard/ecomm-plus',
            da: '/dashboard/ecomm-plus',
        },
        '/dashboard/notifications': {
            en: '/dashboard/notifications',
            fa: '/dashboard/notifications',
            da: '/dashboard/notifications',
        },
        '/dashboard/order': {
            en: '/dashboard/order',
            fa: '/dashboard/order',
            da: '/dashboard/order',
        },
        '/dashboard/profile': {
            en: '/dashboard/profile',
            fa: '/dashboard/profile',
            da: '/dashboard/profile',
        },
        '/dashboard/reviews': {
            en: '/dashboard/reviews',
            fa: '/dashboard/reviews',
            da: '/dashboard/reviews',
        },
        '/dashboard/tickets': {
            en: '/dashboard/tickets',
            fa: '/dashboard/tickets',
            da: '/dashboard/tickets',
        },
    },
})

export type Pathnames = keyof typeof routing.pathnames
export type Locale = (typeof routing.locales)[number]

export const { Link, getPathname, redirect, usePathname, useRouter } =
    createNavigation(routing)
