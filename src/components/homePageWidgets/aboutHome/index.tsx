import { Locale } from '@/i18n/routing'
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

type Props = { params: Promise<{ locale: Locale }> }

export default async function AboutHome({ params }: Props) {
    const api = process.env.NEXT_PUBLIC_API_URL
    if (!api) {
        // Fail soft at render time rather than crashing the entire build.
        console.error(
            '[AboutHome] NEXT_PUBLIC_API_URL is not defined; skipping widget render.'
        )
        return null
    }

    const { locale } = await params
    const route = `${api}/v1/settings/by-key/CONTENT_${locale}_homepage`

    let data: ResultType = {
        success: false,
        result: {},
    }

     const response = await fetch(route, {
        method: 'GET',
        next: { revalidate: 60 * 60, tags: [`home-about-${locale}`] },
    })

    if (!response.ok) return null
    
    data = await response.json()

    if (!data?.result?.value?.html) return null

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

    return <ExpandableContent html={html} />
}
