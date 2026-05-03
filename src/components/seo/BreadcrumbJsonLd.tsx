import { getPathname } from '@/navigation'
import { getLocale } from 'next-intl/server'
import { JSXElementConstructor, ReactElement, ReactNodeArray } from 'react'
import type { WithContext, BreadcrumbList } from 'schema-dts'

const baseUrl = 'https://4sough.com'

interface BreadcrumbItem {
    name: string | ReactElement<any, string | JSXElementConstructor<any>> | ReactNodeArray
    path: string
}

interface IBreadcrumbJsonLd {
    items?: BreadcrumbItem[]
}

export async function BreadcrumbJsonLd({ items }: IBreadcrumbJsonLd) {
    const locale = await getLocale()

    const jsonLd: WithContext<BreadcrumbList> = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: items?.map((item: any, index: number) => ({
            '@type': 'ListItem',
            position: index + 1,
            item: {
                '@id': baseUrl + getPathname({ locale, href: item.path }),
                name: item.name,
            },
        })),
    }

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
                __html: JSON.stringify(jsonLd),
            }}
        />
    )
}
