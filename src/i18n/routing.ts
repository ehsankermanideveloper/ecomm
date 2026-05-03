import { createNavigation } from 'next-intl/navigation'
import { defineRouting } from 'next-intl/routing'
import { locales, defaultLocale } from '../config'

export const routing = defineRouting({
    locales,
    defaultLocale,
    localeDetection: false,
    localePrefix: { mode: 'as-needed' },
    pathnames: {
        '/': '/',
        '/policy': '/policy',
        '/faq': '/faq',
        '/about-us': '/about-us',
        '/auth': '/auth',
        '/product/[slug]': '/product/[slug]',
        '/category': '/category',
        '/category-mobile': '/category-mobile',
        '/welcome': '/welcome',
        '/search': '/search',
        '/search/[slug]': '/search/[slug]',
        '/cart': '/cart',
        '/reviews': '/reviews',
        '/faq/account-settings-verification':
            '/faq/account-settings-verification',
        '/checkout/address': '/checkout/address',
        '/dashboard/order/*/details/:orderCode':
            'dashboard/order/*/details/:orderCode',
        '/dashboard': '/dashboard/overview',
        '/dashboard/addresses': '/dashboard/addresses',
        '/dashboard/ecomm-plus': '/dashboard/ecomm-plus',
        '/dashboard/notifications': '/dashboard/notifications',
        '/dashboard/order': '/dashboard/order',
        '/dashboard/order/[type]/details/[code]':
            '/dashboard/order/[type]/details/[code]',
        '/dashboard/profile': '/dashboard/profile',
        '/dashboard/reviews': '/dashboard/reviews',
        '/dashboard/reviews-ratings': '/dashboard/reviews-ratings',
        '/dashboard/tickets': '/dashboard/tickets',
        '/dashboard/profile/delete': '/dashboard/profile/delete',
        '/contact-us': '/contact-us',
        '/landing/seller': '/landing/seller',
        '/cart/address': '/cart/address',
        '/reviews/[slug]': '/reviews/[slug]',
        '/brand/[slug]': '/brand/[slug]',
        '/store/[storeSlug]': '/store/[storeSlug]',
        '/store/[storeSlug]/about': '/store/[storeSlug]/about',
        '/store/[storeSlug]/laylam': '/store/[storeSlug]/laylam',
    },
})

export type Pathnames = keyof typeof routing.pathnames
export type Locale = (typeof routing.locales)[number]

export const { Link, getPathname, redirect, usePathname, useRouter } =
    createNavigation(routing)
