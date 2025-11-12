import { Response } from '@/queries/types'
import { routing } from '@/i18n/routing'
import { getTranslations } from 'next-intl/server'
import ProductListPage from '@/components/productList/ProductListPage'

interface ICategoryData {
    name: string
    slug: string
    description: string
    seoKeywords: string
    metaTitle: string
    metaDescription: string
    image: {
        link: string
    }
}

const apiBase = process.env.NEXT_PUBLIC_API_URL

async function getCategoryData({
    slug,
    locale,
}: {
    slug: string
    locale: string
}): Promise<Response<ICategoryData>> {
    const headers = new Headers()

    headers.set('Accept-Language', locale)

    const res = await fetch(`${apiBase}/v1/categories/by-slug/${slug}`, {
        headers,
        next: { revalidate: 60 * 10 },
    })

    return res.json()
}

export async function generateMetadata({
    params,
}: {
    params: { slug: string; locale: string }
}) {
    const SITE_ORIGIN = process.env.NEXT_PUBLIC_SITE_URL || 'https://4sough.com'
    const { slug, locale } = params

    const t = await getTranslations({ locale })

    // Canonical
    const isDefaultLocale = locale === routing.defaultLocale
    const canonical = isDefaultLocale
        ? `/search/${slug}`
        : `/${locale}/search/${slug}`
    const readableSlug = decodeURIComponent(slug)

    const categoryData = await getCategoryData({
        slug: params.slug,
        locale: params?.locale,
    })
    const category = categoryData?.result
    const title = category?.metaTitle
    const description = category?.metaDescription
    const imageUrl = category?.image?.link

    return {
        title: title || readableSlug,
        description: description || readableSlug,
        alternates: {
            canonical,
            languages: {
                fa: `${SITE_ORIGIN}/search/${slug}`,
                'fa-AF': `${SITE_ORIGIN}/search/${slug}`,
                ps: `${SITE_ORIGIN}/ps/search/${slug}`,
                'ps-AF': `${SITE_ORIGIN}/ps/search/${slug}`,
                en: `${SITE_ORIGIN}/en/search/${slug}`,
                'en-AF': `${SITE_ORIGIN}/en/search/${slug}`,
                'x-default': `${SITE_ORIGIN}/search/${slug}`,
            },
        },
        openGraph: {
            type: 'website',
            locale: locale,
            url: canonical,
            siteName: t('websiteName'),
            title,
            description,
            images: [
                {
                    url: imageUrl,
                    width: 1042,
                    height: 1042,
                    alt: title,
                },
            ],
        },
        twitter: {
            card: 'summary_large_image',
            title,
            description,
            images: [
                {
                    url: imageUrl,
                    width: 1042,
                    height: 1042,
                    alt: title,
                },
            ],
        },
    }
}

export default function Page() {
    return <ProductListPage />
}
