import { createNavigation } from 'next-intl/navigation'
import { defineRouting } from 'next-intl/routing'
import { locales } from '../config'

export const routing = defineRouting({
    locales,
    defaultLocale: 'en',
    pathnames: {
        '/': '/',
        '/auth': '/auth',
        '/pathnames': {
            en: '/pathnames',
            'fa-AF': '/pathnames',
            da: '/pathnames',
        },
        '/product': {
            en: '/product',
            'fa-AF': '/product',
            da: '/product',
        },
        '/welcome': {
            en: '/welcome',
            'fa-AF': '/welcome',
            da: '/welcome',
        },
        '/search': {
            en: '/search',
            'fa-AF': '/search',
            da: '/search',
        },
        '/cart': {
            en: '/cart',
            'fa-AF': '/cart',
            da: '/cart',
        },
        '/checkout/address': '/checkout/address',
        '/dashboard/order/current': '/dashboard/order/current',
        '/dashboard': {
            en: '/dashboard',
            'fa-AF': '/dashboard',
            da: '/dashboard',
        },
        '/dashboard/addresses': {
            en: '/dashboard/addresses',
            'fa-AF': '/dashboard/addresses',
            da: '/dashboard/addresses',
        },
        '/dashboard/ecomm-plus': {
            en: '/dashboard/ecomm-plus',
            'fa-AF': '/dashboard/ecomm-plus',
            da: '/dashboard/ecomm-plus',
        },
        '/dashboard/notifications': {
            en: '/dashboard/notifications',
            'fa-AF': '/dashboard/notifications',
            da: '/dashboard/notifications',
        },
        '/dashboard/order': {
            en: '/dashboard/order',
            'fa-AF': '/dashboard/order',
            da: '/dashboard/order',
        },
        '/dashboard/profile': {
            en: '/dashboard/profile',
            'fa-AF': '/dashboard/profile',
            da: '/dashboard/profile',
        },
        '/dashboard/reviews': {
            en: '/dashboard/reviews',
            'fa-AF': '/dashboard/reviews',
            da: '/dashboard/reviews',
        },
        '/dashboard/tickets': {
            en: '/dashboard/tickets',
            'fa-AF': '/dashboard/tickets',
            da: '/dashboard/tickets',
        },
    },
})

export type Pathnames = keyof typeof routing.pathnames
export type Locale = (typeof routing.locales)[number]

export const { Link, getPathname, redirect, usePathname, useRouter } =
    createNavigation(routing)
