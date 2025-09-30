import { Locale } from '@/i18n/routing'
import ContainerPrimary from '../containers/primary'
import sanitizeHtml from 'sanitize-html'

type ResultType = {
    success: boolean
    result: {
        id: string
        createdAt: string
        updatedAt: string
        deletedAt?: string
        key:
            | 'CONTENT_fa-AF_homepage'
            | 'CONTENT_ps_homepage'
            | 'CONTENT_en_homepage'
        value: {
            id: string
            html: string
            slug: string
            title: string
            locale: Locale
            ogImage?: string
            keywords?: string[]
            metaDesc?: string
            canonical?: string
            createdAt: string
            metaTitle?: string
            published: boolean
            updatedAt: string
        }
        isEditable?: boolean
    }
}

const api = process.env.NEXT_PUBLIC_API_URL
if (!api) {
    throw new Error(
        'NEXT_PUBLIC_API_URL is not defined in environment variables'
    )
}

type Props = { params: Promise<{ locale: Locale }> }

export default async function FooterContent({ params }: Props) {
    const { locale } = await params
    const route = `${api}/v1/settings/by-key/CONTENT_${locale}_homepage`

    let data: ResultType = {
        success: false,
        result: {
            id: '',
            createdAt: '',
            updatedAt: '',
            key: 'CONTENT_fa-AF_homepage',
            value: {
                id: '',
                html: '',
                slug: '',
                title: '',
                locale,
                createdAt: '',
                updatedAt: '',
                published: false,
            },
        },
    }

    try {
        const response = await fetch(route, { next: { revalidate: 3600 } })
        if (!response.ok) {
            throw new Error(`API request failed with status ${response.status}`)
        }
        data = await response.json()
    } catch (error) {
        return
    }

    if (!data?.result?.id) {
        return null
    }

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name:
            data?.result?.value?.title ?? 'خرید آنلاین در افغانستان با چهارسوق',
        url: data?.result?.value?.canonical ?? 'https://4sough.com',
        breadcrumb: {
            '@type': 'BreadcrumbList',
            itemListElement: [
                {
                    '@type': 'ListItem',
                    position: 1,
                    name: 'خانه',
                    item: 'https://4sough.com',
                },
                {
                    '@type': 'ListItem',
                    position: 2,
                    name:
                        data?.result?.value?.title ??
                        'خرید آنلاین در افغانستان با چهارسوق',
                    item:
                        data?.result?.value?.canonical ??
                        'https://4sough.com/#features',
                },
            ],
        },
    }

    return (
        <div className="bg-grayscale-200 py-4">
            <ContainerPrimary>
                <div
                    id="footer-content"
                    dangerouslySetInnerHTML={{
                        __html: sanitizeHtml(data?.result?.value?.html ?? '', {
                            allowedTags: [
                                'section',
                                'h1',
                                'h2',
                                'h3',
                                'p',
                                'div',
                            ],
                            allowedAttributes: {
                                '*': ['id', 'class', 'dir', 'lang'],
                            },
                        }),
                    }}
                />

                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
                />
            </ContainerPrimary>
        </div>
    )
}
