import { getPathname, Pathnames, routing } from '@/i18n/routing'
import { getDailyLastMod } from '@/lib/sitemap-utils'
import { NextResponse } from 'next/server'
import fetchWithAuth from '@/queries/fetchWithAuth/fetchWithAuth'
import { Response } from '@/queries/types'
import { format } from 'date-fns-tz'

const host = process.env.NEXT_PUBLIC_SITE_URL!
const { defaultLocale } = routing

const locales = ['fa-AF', 'ps-AF', 'en-AF']

export const revalidate = 86400

export async function GET(
    request: Request,
    { params }: { params: { slug: string[] } }
) {
    const slug = params.slug
    const allowedLocales = ['fa', 'en', 'ps']

    if (slug.length === 1 && slug[0].endsWith('-sitemap.xml')) {
        const locale = slug[0].replace('-sitemap.xml', '')
        if (!allowedLocales.includes(locale)) {
            return new NextResponse('Not Found', { status: 404 })
        }
        const xml = generateSitemapIndex(locale)
        return new NextResponse(xml, {
            headers: { 'Content-Type': 'application/xml; charset=utf-8' },
        })
    } else if (
        slug.length === 2 &&
        slug[0].endsWith('-sitemap') &&
        slug[1].endsWith('.xml')
    ) {
        const locale = slug[0].replace('-sitemap', '')
        if (!allowedLocales.includes(locale)) {
            return new NextResponse('Not Found', { status: 404 })
        }
        const type = slug[1].replace('.xml', '')
        const xml = await generateSitemapType(type)
        return new NextResponse(xml, {
            headers: { 'Content-Type': 'application/xml; charset=utf-8' },
        })
    } else {
        return new NextResponse('Not Found', { status: 404 })
    }
}

function prefix(locale: string) {
    return locale === 'fa-AF' ? locale : locale.replace('-AF', '')
}

function generateSitemapIndex(locale: string) {
    const sitemapTypes = ['page', 'product', 'search']
    const sitemapEntries = sitemapTypes
        .map((type) => {
            const loc = `${host}/sitemap_index/${locale}-sitemap/${type}.xml`
            const lastmod = getDailyLastMod()
            return `<sitemap><loc>${loc}</loc><lastmod>${lastmod}</lastmod></sitemap>`
        })
        .join('\n')
    const xml = `<?xml version="1.0" encoding="UTF-8"?><sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${sitemapEntries}</sitemapindex>`
    return xml
}

async function generateSitemapType(type: string) {
    switch (type) {
        case 'page':
            return await generatePageSitemap()
        case 'product':
            return await generateProductSitemap()
        case 'search':
            return await generateSearchSitemap()
        default:
            throw new Error('Invalid type')
    }
}

async function generatePageSitemap() {
    const pages: Pathnames[] = [
        '/',
        '/contact-us',
        '/about-us',
        '/faq',
        '/policy',
    ]
    const urls = pages
        .map((page) => {
            const defaultPath = getPathname({
                locale: defaultLocale,
                href: { pathname: page } as any,
            })
            const defaultLoc = `${host}${defaultPath}`

            const alternates = locales
                .map((loc) => {
                    const altPath = getPathname({
                        locale: prefix(loc),
                        href: { pathname: page } as any,
                    })
                    const href = `${host}${altPath}`
                    return `<xhtml:link rel="alternate" hreflang="${loc}" href="${href}" />`
                })
                .join('\n')

            const xDefault = `<xhtml:link rel="alternate" hreflang="x-default" href="${defaultLoc}" />`

            return `
  <url>
    <loc>${defaultLoc}</loc>
    <lastmod>${getDailyLastMod()}</lastmod>
    ${alternates}
    ${xDefault}
  </url>`
        })
        .join('\n')

    const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls}</urlset>`
    return xml
}

async function generateProductSitemap() {
    try {
        const res = await fetchWithAuth('/v1/market/indexed', {
            next: { revalidate },
        })
        const data = (await res.json()) as Response<
            {
                slug: string
                createdAt?: string
                updatedAt?: string
                active?: boolean
            }[]
        >

        const products = data?.result ?? []

        const urls = products
            .map((product) => {
                const defaultPath = getPathname({
                    locale: defaultLocale,
                    href: {
                        pathname: `/product/[slug]`,
                        params: { slug: product.slug },
                    },
                })
                const defaultLoc = `${host}${defaultPath}`

                const alternates = locales
                    .map((loc) => {
                        const altPath = getPathname({
                            locale: prefix(loc),
                            href: {
                                pathname: `/product/[slug]`,
                                params: { slug: product.slug },
                            },
                        })
                        const href = `${host}${altPath}`

                        return `<xhtml:link rel="alternate" hreflang="${loc}" href="${href}" />`
                    })
                    .join('\n')

                const xDefault = `<xhtml:link rel="alternate" hreflang="x-default" href="${defaultLoc}" />`

                return `<url>
    <loc>${defaultLoc}</loc>
    <lastmod>${format((product.updatedAt ?? product.createdAt)!, "yyyy-MM-dd'T'HH:mm:ssxxx", { timeZone: 'Asia/Kabul' })}</lastmod>
    ${alternates}
    ${xDefault}
  </url>`
            })
            .join('\n')

        const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xhtml="http://www.w3.org/1999/xhtml"
>
${urls}
</urlset>`
        return xml
    } catch (error) {
        console.error('Error generating product sitemap:', error)
        return `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml"></urlset>`
    }
}

async function generateSearchSitemap() {
    try {
        const res = await fetchWithAuth('/v1/categories?offset=0&size=99', {
            next: { revalidate },
        })
        const data = (await res.json()) as Response<
            {
                slug: string
                createdAt?: string
                updatedAt?: string
                active?: boolean
            }[]
        >

        if (!data?.result) {
            return 'No categories found'
        }

        const categories = data.result

        const urls = categories
            .map((category) => {
                const defaultPath = getPathname({
                    locale: defaultLocale,
                    href: {
                        pathname: `/search/[slug]`,
                        params: { slug: category.slug },
                    },
                })
                const defaultLoc = `${host}${defaultPath}`

                const alternates = locales
                    .map((loc) => {
                        const altPath = getPathname({
                            locale: prefix(loc),
                            href: {
                                pathname: '/search/[slug]',
                                params: { slug: category.slug },
                            },
                        })
                        const href = `${host}${altPath}`
                        return `<xhtml:link rel="alternate" hreflang="${loc}" href="${href}"/>`
                    })
                    .join('\n')

                const xDefault = `<xhtml:link rel="alternate" hreflang="x-default" href="${defaultLoc}"/>`

                return `
  <url>
    <loc>${defaultLoc}</loc>
    <lastmod>${category.updatedAt ?? category.createdAt ? format((category.updatedAt ?? category.createdAt)!, "yyyy-MM-dd'T'HH:mm:ssxxx", { timeZone: 'Asia/Kabul' }) : getDailyLastMod()}</lastmod>
    ${alternates}
    ${xDefault}
  </url>`
            })
            .join('\n')

        const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls}</urlset>`
        return xml
    } catch (error) {
        console.error('Error generating sitemap:', error)
        return 'Internal Server Error'
    }
}
