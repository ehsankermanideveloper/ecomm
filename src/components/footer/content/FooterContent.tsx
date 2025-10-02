import { Locale } from '@/i18n/routing'
import ContainerPrimary from '../../containers/primary'
import sanitizeHtml from 'sanitize-html'
import ExpandableContent from './ExpandableContent'

type ResultType = {
    success: boolean
    result: {
        id?: string
        createdAt?: string
        updatedAt?: string
        deletedAt?: string
        key?:
            | 'CONTENT_fa-AF_homepage'
            | 'CONTENT_ps_homepage'
            | 'CONTENT_en_homepage'
        value?: {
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
        result: {},
    }

    const response = await fetch(route, { method: 'GET' })
    data = await response.json()

    if (!data?.result?.value?.html) return null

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

    const html = sanitizeHtml(data?.result?.value?.html, {
        allowedTags: [
            'p',
            'br',
            'strong',
            'em',
            'u',
            'a',
            'ul',
            'ol',
            'li',
            'h1',
            'h2',
            'h3',
            'h4',
            'h5',
            'h6',
        ],
        allowedAttributes: {
            a: ['href', 'target', 'rel'],
            img: [
                'src',
                'srcset',
                'alt',
                'title',
                'width',
                'height',
                'loading',
            ],
        },
    })

    return (
        <div className="bg-grayscale-200 py-4">
            <ContainerPrimary>
                <ExpandableContent html={html} />

                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
                />
            </ContainerPrimary>
        </div>
    )
}
