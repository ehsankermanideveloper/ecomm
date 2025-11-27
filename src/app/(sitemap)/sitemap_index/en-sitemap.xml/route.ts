import { NextResponse } from 'next/server'
import { getWeeklyLastMod } from '@/app/(sitemap)/sitemap_index.xml/route'

const host = process.env.NEXT_PUBLIC_SITE_URL!

const sitemapTypes = ['page', 'product', 'search']

export async function GET() {
    const sitemapEntries = ['en']
        .map((locale) =>
            sitemapTypes
                .map((type) => {
                    const loc = `${host}/sitemap_index/${locale}-sitemap/${type}.xml`
                    const lastmod = getWeeklyLastMod()

                    return `
        <sitemap>
          <loc>${loc}</loc>
          <lastmod>${lastmod}</lastmod>
        </sitemap>`
                })
                .join('\n')
        )
        .join('\n')

    const xml = `<?xml version="1.0" encoding="UTF-8"?> <sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${sitemapEntries}</sitemapindex>`

    return new NextResponse(xml, {
        headers: { 'Content-Type': 'application/xml; charset=utf-8' },
    })
}
