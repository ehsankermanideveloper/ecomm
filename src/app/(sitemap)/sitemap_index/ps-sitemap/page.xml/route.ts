import { getPathname, Pathnames, routing } from '@/i18n/routing'
import { NextResponse } from 'next/server'
import { getWeeklyLastMod } from '@/app/(sitemap)/sitemap_index.xml/route'

const host = process.env.NEXT_PUBLIC_SITE_URL!
const { locales, defaultLocale } = routing

const pages: Pathnames[] = ['/', '/contact-us', '/about-us', '/faq', '/policy']

export async function GET() {
    const urls = pages
        .map((href) => {
            const defaultPath = getPathname({
                locale: defaultLocale,
                href: { pathname: href } as any,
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
                        href: { pathname: href } as any,
                    })
                    const altUrl = `${host}${altPath}`

                    return `
        <xhtml:link 
            rel="alternate" 
            hreflang="${loc}" 
            href="${altUrl}" 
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
    <loc>${host}/ps${defaultPath}</loc>
    <lastmod>${getWeeklyLastMod()}</lastmod>
    ${alternates}
    ${xDefault}
  </url>`
        })
        .join('\n')

    const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" >${urls}</urlset>`

    return new NextResponse(xml, {
        headers: { 'Content-Type': 'application/xml; charset=utf-8' },
    })
}
