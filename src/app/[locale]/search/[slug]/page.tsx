import { Response } from '@/queries/types'
import { routing } from '@/i18n/routing'
import { getTranslations } from 'next-intl/server'
import ProductListPage from '@/components/productList/ProductListPage'

interface ICategoryData {
    name: string
    slug: string
    description: string
    seoKeywords: string
    metaTitle: string | null
    metaDescription: string | null
    seoCanonicalTag: string | null
    seoIndex: boolean
    seoFollow: boolean
    image: {
        link: string
        altText: string | null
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

    const isDefaultLocale = locale === routing.defaultLocale

    const categoryData = await getCategoryData({
        slug: params.slug,
        locale: params?.locale,
    })
    const category = categoryData?.result

    const title = category?.metaTitle || `خرید ${category?.name} - چهارسوق`
    const description =
        category?.metaDescription ||
        `خرید آنلاین ${category?.name} در افغانستان با بهترین قیمت از چهارسوق. همین‌حالا ${category?.name} مدنظرتان را با پرداخت و تحویل درب منزل سفارش دهید.`
    const canonical = category?.seoCanonicalTag
        ? category.seoCanonicalTag
        : isDefaultLocale
          ? `/search/${slug}`
          : `/${locale}/search/${slug}`
    const follow = category?.seoFollow ?? true
    const index = category?.seoIndex ?? true
    const imageUrl = category?.image?.link || '/logo.png'
    const keywords = category?.seoKeywords
        ? category.seoKeywords.split(',').map((k) => k.trim())
        : ['چهارسوق']

    return {
        title,
        description,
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
        robots: { follow, index },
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
        keywords,
    }
}

export default function Page() {
    return <ProductListPage />
}
