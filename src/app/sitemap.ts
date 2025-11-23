import { MetadataRoute } from 'next'
import { getPathname, routing } from '@/i18n/routing'

const host = process.env.NEXT_PUBLIC_SITE_URL!
const { locales } = routing

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const pages = ['/'] as const

    const entries: MetadataRoute.Sitemap = []

    for (const locale of locales) {
        for (const href of pages) {
            const path = getPathname({
                locale,
                href: {
                    pathname: href,
                },
            })
            entries.push({
                url: host + path,
                lastModified: new Date().toISOString(),
                alternates: {
                    languages: Object.fromEntries(
                        locales.map((loc) => {
                            const altPath =
                                host +
                                getPathname({
                                    locale: loc,
                                    href: {
                                        pathname: href,
                                    },
                                })
                            return [loc, altPath]
                        })
                    ),
                },
            })
        }
    }

    return entries
}
