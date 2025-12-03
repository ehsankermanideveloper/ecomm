import { NextResponse } from 'next/server'
import { routing } from '@/i18n/routing'
import fetchWithAuth from '@/queries/fetchWithAuth/fetchWithAuth'
import { Response } from '@/queries/types'
import { format } from 'date-fns-tz'
import { getWeeklyLastMod } from '@/lib/sitemap-utils'

const host = process.env.NEXT_PUBLIC_SITE_URL!
const { locales, defaultLocale } = routing

export const revalidate = 86400

export async function GET() {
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
            return new NextResponse('No categories found', { status: 404 })
        }

        const categories = data.result

        const urls = categories
            .map((category) => {
                const defaultUrl = `/search/${category.slug}`

                const alternates = [...locales, 'fa', 'ps-AF', 'en-AF']
                    .map((loc) => {
                        const prefix =
                            loc === defaultLocale || loc === 'fa'
                                ? ''
                                : loc === 'ps-AF' || loc === 'en-AF'
                                  ? `/${loc.replace('-AF', '')}`
                                  : `/${loc}`
                        return `<xhtml:link rel="alternate" hreflang="${loc}" href="${host}${prefix}${defaultUrl}"/>`
                    })
                    .join('\n')

                const xDefault = `<xhtml:link rel="alternate" hreflang="x-default" href="${host}${defaultUrl}"/>`

                return `
  <url>
    <loc>${host}/en${defaultUrl}</loc>
    <lastmod>${category.updatedAt ?? category.createdAt ? format((category.updatedAt ?? category.createdAt)!, "yyyy-MM-dd'T'HH:mm:ssxxx", { timeZone: 'Asia/Kabul' }) : getWeeklyLastMod()}</lastmod>
    ${alternates}
    ${xDefault}
  </url>`
            })
            .join('\n')

        const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>`

        return new NextResponse(xml, {
            headers: { 'Content-Type': 'application/xml; charset=utf-8' },
        })
    } catch (error) {
        console.error('Error generating sitemap:', error)
        return new NextResponse('Internal Server Error', { status: 500 })
    }
}
