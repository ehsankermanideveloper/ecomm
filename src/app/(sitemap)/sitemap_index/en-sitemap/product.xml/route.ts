import { NextResponse } from 'next/server'
import { getPathname, routing } from '@/i18n/routing'
import fetchWithAuth from '@/queries/fetchWithAuth/fetchWithAuth'
import { Response } from '@/queries/types'
import { format } from 'date-fns-tz'

const host = process.env.NEXT_PUBLIC_SITE_URL!.replace(/\/$/, '')
const { locales, defaultLocale } = routing

export const revalidate = 86400

export async function GET() {
    const res = await fetchWithAuth('/v1/market/cache', {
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

            const alternates = [...locales, 'fa', 'ps-AF', 'en-AF']
                .map((loc) => {
                    const prefix =
                        loc === defaultLocale || loc === 'fa'
                            ? defaultLocale
                            : loc === 'ps-AF' || loc === 'en-AF'
                              ? `${loc.replace('-AF', '')}`
                              : `${loc}`
                    const altPath = getPathname({
                        locale: prefix,
                        href: {
                            pathname: `/product/[slug]`,
                            params: { slug: product.slug },
                        },
                    })
                    const href = `${host}${altPath}`

                    return `
        <xhtml:link 
          rel="alternate" 
          hreflang="${loc}" 
          href="${href}" 
        />`
                })
                .join('\n')

            const xDefault = `
        <xhtml:link 
          rel="alternate" 
          hreflang="x-default" 
          href="${defaultLoc}" 
        />`

            return `
  <url>
    <loc>${host}/en${defaultPath}</loc>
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

    return new NextResponse(xml, {
        headers: { 'Content-Type': 'application/xml; charset=utf-8' },
    })
}
