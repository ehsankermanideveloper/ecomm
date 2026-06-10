import { getPathname, Pathnames, routing } from '@/i18n/routing'
import { getDailyLastMod } from '@/lib/sitemap-utils'
import { NextResponse } from 'next/server'
import fetchWithAuth from '@/queries/fetchWithAuth/fetchWithAuth'
import { Response } from '@/queries/types'
import { format } from 'date-fns-tz'

const host = process.env.NEXT_PUBLIC_SITE_URL!
const apiBase = process.env.NEXT_PUBLIC_API_URL!
const { defaultLocale } = routing
const BRANDS_PAGE_SIZE = 500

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
        const xml = await generateSitemapType(type, locale)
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

function toRoutingLocale(sitemapLocale: string) {
    return sitemapLocale === 'fa' ? 'fa-AF' : sitemapLocale
}

function generateSitemapIndex(locale: string) {
    const sitemapTypes = ['page', 'product', 'search', 'store', 'brand']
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

async function generateSitemapType(type: string, locale: string) {
    switch (type) {
        case 'page':
            return await generatePageSitemap()
        case 'product':
            return await generateProductSitemap(locale)
        case 'search':
            return await generateSearchSitemap(locale)
        case 'store':
            return await generateStoreSitemap(locale)
        case 'brand':
            return await generateBrandSitemap(locale)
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

async function generateProductSitemap(locale: string) {
    const routingLocale = toRoutingLocale(locale)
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
                const locPath = getPathname({
                    locale: routingLocale,
                    href: {
                        pathname: `/product/[slug]`,
                        params: { slug: product.slug },
                    },
                })
                const loc = `${host}${locPath}`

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

                const xDefaultPath = getPathname({
                    locale: defaultLocale,
                    href: {
                        pathname: `/product/[slug]`,
                        params: { slug: product.slug },
                    },
                })
                const xDefault = `<xhtml:link rel="alternate" hreflang="x-default" href="${host}${xDefaultPath}" />`

                return `<url>
    <loc>${loc}</loc>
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

async function generateSearchSitemap(locale: string) {
    const routingLocale = toRoutingLocale(locale)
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
                const locPath = getPathname({
                    locale: routingLocale,
                    href: {
                        pathname: `/search/[slug]`,
                        params: { slug: category.slug },
                    },
                })
                const loc = `${host}${locPath}`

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

                const xDefaultPath = getPathname({
                    locale: defaultLocale,
                    href: {
                        pathname: `/search/[slug]`,
                        params: { slug: category.slug },
                    },
                })
                const xDefault = `<xhtml:link rel="alternate" hreflang="x-default" href="${host}${xDefaultPath}"/>`

                return `
  <url>
    <loc>${loc}</loc>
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

async function generateStoreSitemap(locale: string) {
    const routingLocale = toRoutingLocale(locale)
    try {
        const res = await fetchWithAuth('/v1/public/seo/sitemaps/stores', {
            next: { revalidate },
        })
        const data = (await res.json()) as Response<
            {
                name: string
                slug: string
                createdAt?: string
                updatedAt?: string
            }[]
        >

        const stores = data?.result ?? []

        const urls = stores
            .map((store) => {
                const locPath = getPathname({
                    locale: routingLocale,
                    href: {
                        pathname: '/store/[storeSlug]',
                        params: { storeSlug: store.slug },
                    },
                })
                const loc = `${host}${locPath}`

                const alternates = locales
                    .map((loc) => {
                        const altPath = getPathname({
                            locale: prefix(loc),
                            href: {
                                pathname: '/store/[storeSlug]',
                                params: { storeSlug: store.slug },
                            },
                        })
                        const href = `${host}${altPath}`
                        return `<xhtml:link rel="alternate" hreflang="${loc}" href="${href}" />`
                    })
                    .join('\n')

                const xDefaultPath = getPathname({
                    locale: defaultLocale,
                    href: {
                        pathname: '/store/[storeSlug]',
                        params: { storeSlug: store.slug },
                    },
                })
                const xDefault = `<xhtml:link rel="alternate" hreflang="x-default" href="${host}${xDefaultPath}" />`

                const lastmod =
                    store.updatedAt ?? store.createdAt
                        ? format(
                              (store.updatedAt ?? store.createdAt)!,
                              "yyyy-MM-dd'T'HH:mm:ssxxx",
                              { timeZone: 'Asia/Kabul' }
                          )
                        : getDailyLastMod()

                return `<url>
    <loc>${loc}</loc>
    <lastmod>${lastmod}</lastmod>
    ${alternates}
    ${xDefault}
  </url>`
            })
            .join('\n')

        const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls}</urlset>`
        return xml
    } catch (error) {
        console.error('Error generating store sitemap:', error)
        return `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml"></urlset>`
    }
}

type SitemapBrand = {
    slug: string
    status?: number
    createdAt?: string
    updatedAt?: string
}

async function fetchAllBrandsForSitemap(): Promise<SitemapBrand[]> {
    const brands: SitemapBrand[] = []
    let pageIndex = 0

    while (true) {
        const res = await fetch(
            `${apiBase}/v1/brands?offset=${pageIndex}&size=${BRANDS_PAGE_SIZE}`,
            { next: { revalidate } }
        )
        const data = (await res.json()) as Response<SitemapBrand[]>
        const page = data?.result ?? []

        for (const brand of page) {
            if (brand.slug && brand.status !== 0) {
                brands.push(brand)
            }
        }

        if (page.length < BRANDS_PAGE_SIZE) break
        pageIndex += 1
    }

    return brands
}

async function generateBrandSitemap(locale: string) {
    const routingLocale = toRoutingLocale(locale)
    try {
        const brands = await fetchAllBrandsForSitemap()

        const urls = brands
            .map((brand) => {
                const locPath = getPathname({
                    locale: routingLocale,
                    href: {
                        pathname: '/brand/[slug]',
                        params: { slug: brand.slug },
                    },
                })
                const loc = `${host}${locPath}`

                const alternates = locales
                    .map((loc) => {
                        const altPath = getPathname({
                            locale: prefix(loc),
                            href: {
                                pathname: '/brand/[slug]',
                                params: { slug: brand.slug },
                            },
                        })
                        const href = `${host}${altPath}`
                        return `<xhtml:link rel="alternate" hreflang="${loc}" href="${href}" />`
                    })
                    .join('\n')

                const xDefaultPath = getPathname({
                    locale: defaultLocale,
                    href: {
                        pathname: '/brand/[slug]',
                        params: { slug: brand.slug },
                    },
                })
                const xDefault = `<xhtml:link rel="alternate" hreflang="x-default" href="${host}${xDefaultPath}" />`

                const lastmod =
                    brand.updatedAt ?? brand.createdAt
                        ? format(
                              (brand.updatedAt ?? brand.createdAt)!,
                              "yyyy-MM-dd'T'HH:mm:ssxxx",
                              { timeZone: 'Asia/Kabul' }
                          )
                        : getDailyLastMod()

                return `<url>
    <loc>${loc}</loc>
    <lastmod>${lastmod}</lastmod>
    ${alternates}
    ${xDefault}
  </url>`
            })
            .join('\n')

        const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls}</urlset>`
        return xml
    } catch (error) {
        console.error('Error generating brand sitemap:', error)
        return `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml"></urlset>`
    }
}
