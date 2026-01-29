import { getPathname } from '@/navigation'
import { getLocale, getTranslations } from 'next-intl/server'
import type { BreadcrumbList, CollectionPage, ItemList } from 'schema-dts'

const baseUrl = 'https://4sough.com'

interface BreadcrumbItem {
    name: string
    item: string
}

interface ItemListItem {
    position: number
    url: string
}

interface ICategoryJsonLd {
    title: string
    description: string
    url: string
    breadcrumb?: BreadcrumbItem[]
    itemList?: ItemListItem[]
    numberOfItems?: number
}

export async function CategoryJsonLd({
    title,
    description,
    url,
    breadcrumb,
    itemList,
    numberOfItems,
}: ICategoryJsonLd) {
    const locale = await getLocale()
    const t = await getTranslations()

    const inLanguage = { 'fa-AF': 'fa-AF', ps: 'ps-AF', en: 'en-AF' }[locale]

    const fullUrl = `${baseUrl}${url}`
    const breadcrumbId = `${fullUrl}#breadcrumb`
    const itemListId = `${fullUrl}#itemlist`

    const graph: (BreadcrumbList | CollectionPage | ItemList)[] = []

    if (breadcrumb) {
        graph.push({
            '@type': 'BreadcrumbList',
            '@id': breadcrumbId,
            itemListElement: [
                {
                    name: t('home-title'),
                    item: baseUrl + getPathname({ locale, href: '/' }),
                },
                ...breadcrumb,
            ].map((item, index) => ({
                '@type': 'ListItem',
                position: index + 1,
                name: item.name,
                item: item.item,
            })),
        } as BreadcrumbList)
    }

    graph.push({
        '@type': 'CollectionPage',
        '@id': fullUrl,
        url: fullUrl,
        name: title,
        description: description,
        inLanguage,
        isPartOf: {
            '@type': 'WebSite',
            '@id': `${baseUrl}/#website`,
        },
        breadcrumb: breadcrumb ? { '@id': breadcrumbId } : undefined,
    } as CollectionPage)

    if (itemList && numberOfItems) {
        graph.push({
            '@type': 'ItemList',
            '@id': itemListId,
            itemListOrder: 'https://schema.org/ItemListOrderAscending',
            numberOfItems: numberOfItems,
            itemListElement: itemList.map((item) => ({
                '@type': 'ListItem',
                position: item.position,
                url: item.url,
            })),
        } as ItemList)
    }

    const jsonLd = {
        '@context': 'https://schema.org',
        '@graph': graph,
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
