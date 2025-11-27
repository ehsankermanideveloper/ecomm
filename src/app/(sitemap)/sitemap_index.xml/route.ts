import { NextResponse } from 'next/server'
import { format } from 'date-fns-tz'
import { getWeeklyLastMod } from '@/lib/sitemap-utils'

const host = process.env.NEXT_PUBLIC_SITE_URL!

export async function GET() {
    const locales = ['fa', 'en', 'ps']
    const sitemapEntries = locales
        .map((locale) => {
            const loc = `${host}/sitemap_index/${locale}-sitemap.xml`
            const lastmod = getWeeklyLastMod()
            return `
        <sitemap>
          <loc>${loc}</loc>
          <lastmod>${lastmod}</lastmod>
        </sitemap>`
        })
        .join('\n')

    const xml = `<?xml version="1.0" encoding="UTF-8"?><sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${sitemapEntries}</sitemapindex>`

    return new NextResponse(xml, {
        headers: { 'Content-Type': 'application/xml; charset=utf-8' },
    })
}
