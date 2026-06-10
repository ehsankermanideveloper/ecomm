import { routing } from '@/i18n/routing'
import { getPathname } from '@/navigation'
import { getLocale } from 'next-intl/server'
import { isValidElement, type ReactNode } from 'react'
import type { BreadcrumbList, WithContext } from 'schema-dts'

const baseUrl = 'https://4sough.com'

type BreadcrumbJsonLdHref =
    | string
    | {
          pathname: string
          params?: Record<string, string>
      }

export interface BreadcrumbJsonLdItem {
    name?: ReactNode
    href?: BreadcrumbJsonLdHref
    path?: BreadcrumbJsonLdHref
    url?: BreadcrumbJsonLdHref
}

interface IBreadcrumbJsonLd {
    items?: BreadcrumbJsonLdItem[]
}

function reactNodeToText(node: ReactNode): string {
    if (node === null || node === undefined || typeof node === 'boolean') {
        return ''
    }

    if (typeof node === 'string' || typeof node === 'number') {
        return String(node)
    }

    if (Array.isArray(node)) {
        return node.map(reactNodeToText).join('')
    }

    if (isValidElement<{ children?: ReactNode }>(node)) {
        return reactNodeToText(node.props.children)
    }

    return ''
}

function stripLocalePrefix(path: string) {
    if (!path.startsWith('/')) return path

    const locales = routing.locales as readonly string[]

    for (const locale of locales) {
        if (path === `/${locale}`) {
            return '/'
        }

        if (path.startsWith(`/${locale}/`)) {
            return path.replace(`/${locale}`, '') || '/'
        }
    }

    return path
}

function splitPathSuffix(path: string) {
    const match = path.match(/^([^?#]*)([?#].*)?$/)

    return {
        pathname: match?.[1] || '/',
        suffix: match?.[2] || '',
    }
}

function getItemHref(item: BreadcrumbJsonLdItem) {
    return item.href ?? item.path ?? item.url
}

function localizeStringPath(path: string, locale: string) {
    let internalPath = path

    try {
        if (/^https?:\/\//i.test(path)) {
            const url = new URL(path)
            internalPath = `${url.pathname}${url.search}${url.hash}`
        }
    } catch {
        internalPath = path
    }

    const cleanPath = stripLocalePrefix(internalPath)
    const { pathname, suffix } = splitPathSuffix(cleanPath)

    const normalizedPathname = pathname.startsWith('/')
        ? pathname
        : `/${pathname}`

    if (locale === routing.defaultLocale) {
        return `${normalizedPathname}${suffix}`
    }

    if (normalizedPathname === '/') {
        return `/${locale}${suffix}`
    }

    return `/${locale}${normalizedPathname}${suffix}`
}

function buildAbsoluteUrl(href: BreadcrumbJsonLdHref, locale: string) {
    if (typeof href === 'string') {
        return new URL(localizeStringPath(href, locale), baseUrl).toString()
    }

    const pathname = getPathname({
        locale,
        href: href as any,
    })

    return new URL(pathname, baseUrl).toString()
}

export async function BreadcrumbJsonLd({ items = [] }: IBreadcrumbJsonLd) {
    const locale = await getLocale()

    const validItems = items
        .map((item) => ({
            name: reactNodeToText(item.name).trim(),
            href: getItemHref(item),
        }))
        .filter((item): item is { name: string; href: BreadcrumbJsonLdHref } =>
            Boolean(item.name && item.href)
        )

    const jsonLd: WithContext<BreadcrumbList> = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: validItems.map((item, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            item: {
                '@id': buildAbsoluteUrl(item.href, locale),
                name: item.name,
            },
        })),
    }

    const safeJsonLd = JSON.stringify(jsonLd).replace(/</g, '\\u003c')

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
                __html: safeJsonLd,
            }}
        />
    )
}