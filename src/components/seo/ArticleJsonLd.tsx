import { useLocale } from 'next-intl'
import type { WithContext, Article } from 'schema-dts'

const baseUrl = 'https://4sough.com'

interface IArticleJsonLd {
    headline: string
    description: string
    url: string
    datePublished?: string
    dateModified?: string
    author?: string
    publisher?: string
}

export function ArticleJsonLd({
    headline,
    description,
    url,
    datePublished,
    dateModified,
    author = 'Ecommerce Store',
    publisher = 'Ecommerce Store'
}: IArticleJsonLd) {
    const locale = useLocale()

    const jsonLd: WithContext<Article> = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: headline,
        description: description,
        url: `${baseUrl}/${locale}${url}`,
        datePublished: datePublished || new Date().toISOString(),
        dateModified: dateModified || new Date().toISOString(),
        author: {
            '@type': 'Organization',
            name: author,
        },
        publisher: {
            '@type': 'Organization',
            name: publisher,
            logo: {
                '@type': 'ImageObject',
                url: `${baseUrl}/logo.svg`, // Replace with actual logo URL
            },
        },
        mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': `${baseUrl}/${locale}${url}`,
        },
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