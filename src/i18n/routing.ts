import { createNavigation } from 'next-intl/navigation'
import { defineRouting } from 'next-intl/routing'
import { locales, defaultLocale } from '../config'

export const routing = defineRouting({
    locales,
    defaultLocale,
    localeDetection: false,
    localePrefix: {
        mode: 'as-needed',
    },
    pathnames: {
        '/': '/',
        '/auth': '/auth',
        '/pathnames': {
            en: '/pathnames',
            'fa-AF': '/pathnames',
            ps: '/pathnames',
        },
        '/product': {
            en: '/product',
            'fa-AF': '/product',
            ps: '/product',
        },
        '/product/[slug]': {
            en: '/product/[slug]',
            'fa-AF': '/product/[slug]',
            ps: '/product/[slug]',
        },
        '/category': {
            en: '/category',
            'fa-AF': '/category',
            ps: '/category',
        },
        '/category-mobile': {
            en: '/category-mobile',
            'fa-AF': '/category-mobile',
            ps: '/category-mobile',
        },
        '/welcome': {
            en: '/welcome',
            'fa-AF': '/welcome',
            ps: '/welcome',
        },
        '/search': {
            en: '/search',
            'fa-AF': '/search',
            ps: '/search',
        },
        '/cart': {
            en: '/cart',
            'fa-AF': '/cart',
            ps: '/cart',
        },
        '/reviews': '/reviews',
        '/faq/account-settings-verification': {
            en: '/faq/account-settings-verification',
            'fa-AF': '/faq/account-settings-verification',
            ps: '/faq/account-settings-verification',
        },
        '/checkout/address': '/checkout/address',
        '/dashboard/order/*/details/:orderCode':
            'dashboard/order/*/details/:orderCode',
        '/dashboard': {
            en: '/dashboard',
            'fa-AF': '/dashboard',
            ps: '/dashboard',
        },
        '/dashboard/addresses': {
            en: '/dashboard/addresses',
            'fa-AF': '/dashboard/addresses',
            ps: '/dashboard/addresses',
        },
        '/dashboard/ecomm-plus': {
            en: '/dashboard/ecomm-plus',
            'fa-AF': '/dashboard/ecomm-plus',
            ps: '/dashboard/ecomm-plus',
        },
        '/dashboard/notifications': {
            en: '/dashboard/notifications',
            'fa-AF': '/dashboard/notifications',
            ps: '/dashboard/notifications',
        },
        '/dashboard/order': {
            en: '/dashboard/order',
            'fa-AF': '/dashboard/order',
            ps: '/dashboard/order',
        },
        '/dashboard/profile': {
            en: '/dashboard/profile',
            'fa-AF': '/dashboard/profile',
            ps: '/dashboard/profile',
        },
        '/dashboard/reviews': {
            en: '/dashboard/reviews',
            'fa-AF': '/dashboard/reviews',
            ps: '/dashboard/reviews',
        },
        '/dashboard/tickets': {
            en: '/dashboard/tickets',
            'fa-AF': '/dashboard/tickets',
            ps: '/dashboard/tickets',
        },
        '/dashboard/profile/delete': {
            en: '/dashboard/profile/delete',
            'fa-AF': '/dashboard/profile/delete',
            ps: '/dashboard/profile/delete',
        },
        '/contact-us': {
            en: '/contact-us',
            'fa-AF': '/contact-us',
            ps: '/contact-us',
        },
        '/landing/seller': '/landing/seller',
        '/policy': '/policy',
    },
})

export type Pathnames = keyof typeof routing.pathnames
export type Locale = (typeof routing.locales)[number]

export const { Link, getPathname, redirect, usePathname, useRouter } =
    createNavigation(routing)
