import ProductPage from '@/components/product/pages/productPage'
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd'
import { ProductJsonLd } from '@/components/seo/ProductJsonLd'
import { getCustomerCityIdFromServerCookies } from '@/feature/customerCity/cookie.server'
import { Locale, routing } from '@/i18n/routing'
import { altLang } from '@/lib/altLang'
import { Response } from '@/queries/types'
import { GetProductBySlugResult } from '@/queries/product/useProductData'
import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { notFound } from 'next/navigation'

const apiBase = process.env.NEXT_PUBLIC_API_URL
const SITE_ORIGIN = 'https://4sough.com'

// ISR: revalidate product pages every hour; on-demand revalidation via tag 'product'
export const revalidate = 60 * 60 * 24

// ---------- generateStaticParams (ISR) ----------

export async function generateStaticParams() {
    try {
        const res = await fetch(`${apiBase}/v1/market/cache`, {
            headers: { 'accept-language': 'fa-AF' },
            next: { revalidate: 60 * 60 * 24, tags: ['product'] },
        } as RequestInit)
        if (!res.ok) return []
        const data = await res.json()
        const locales = routing?.locales ?? []

        return (data?.result ?? []).flatMap((product: { slug: string }) =>
            locales.map((locale: string) => ({ slug: product.slug, locale }))
        )
    } catch (error) {
        console.error('Error generating static params:', error)
        return []
    }
}

// ---------- data fetching ----------

async function getProductData({
    slug,
    locale,
    sortCityId,
}: {
    slug: string
    locale: Locale
    sortCityId?: string
}): Promise<Response<GetProductBySlugResult>> {
    const headers = new Headers()
    headers.set('Accept-Language', locale)
    const effectiveSortCityId =
        sortCityId ?? getCustomerCityIdFromServerCookies()
    const sortCityParam = effectiveSortCityId
        ? `?sortCityId=${encodeURIComponent(effectiveSortCityId)}`
        : ''

    try {
        const res = await fetch(
            `${apiBase}/v1/market/product/by-slug/${slug}${sortCityParam}`,
            {
                headers,
                ...(effectiveSortCityId
                    ? { cache: 'no-store' }
                    : {
                          next: { revalidate: 60 * 60 * 24, tags: ['product'] },
                      }),
            } as RequestInit
        )

        if (res.status === 404) return { success: false, result: undefined }

        const contentType = res.headers.get('content-type')
        if (!contentType || !contentType.includes('application/json')) {
            return { success: false, result: undefined }
        }

        return res.json()
    } catch {
        return { success: false, result: undefined }
    }
}

export async function generateMetadata({
    params,
}: {
    params: { slug: string; locale: Locale }
}): Promise<Metadata> {
    const isProduction = process.env.NEXT_PUBLIC_ENV === 'production'
    const t = await getTranslations()
    const { slug, locale } = params
    const isDefaultLocale = locale === routing.defaultLocale

    const productRes = await getProductData({ slug, locale })
    const p = productRes?.result?.product

    if (!p) {
        return {
            title: t('not-found-page-title'),
            description: t('not-found-page-content'),
        }
    }

    const title = p?.metaTitle || `خرید ${p?.name} - چهارسوق`
    const description =
        p?.metaDescription ||
        `خرید آنلاین ${p?.name} در افغانستان با بهترین قیمت از چهارسوق.`

    const canonical =
        p?.seoCanonicalTag ||
        (isDefaultLocale ? `/product/${slug}` : `/${locale}/product/${slug}`)

    const follow = isProduction ? p?.seoFollow : false
    const index = isProduction ? p?.seoIndex : false

    const ogImages = p?.galleries?.length
        ? p.galleries.map((g: any) => ({
              url: g?.file?.link,
              alt: g?.file?.altText || p?.name,
          }))
        : []

    const keywords = p?.seoKeywords
        ? p.seoKeywords.split(',').map((k: string) => k.trim())
        : ['چهارسوق']

    return {
        metadataBase: new URL(SITE_ORIGIN),
        title,
        description,
        alternates: {
            canonical,
            languages: altLang(`/product/${slug}`),
        },
        robots: { follow, index },
        openGraph: {
            type: 'website',
            siteName: '4Sough',
            locale: locale.replace('-', '_'),
            url: canonical,
            title,
            description,
            images: ogImages,
        },
        twitter: {
            card: 'summary_large_image',
            title,
            description,
            images: ogImages?.[0]?.url ? [ogImages[0].url] : [],
        },
        keywords,
    }
}

// ---------- صفحه اصلی ----------

export default async function ProductPageComponent({
    params,
}: {
    params: { slug: string; locale: Locale }
}) {
    const { slug, locale } = params
    const res = await getProductData({ slug, locale })
    const t = await getTranslations()

    if (!res?.result) {
        notFound()
    }

    return (
        <>
            <BreadcrumbJsonLd
                items={[
                    { name: t('home-title'), path: '/' },
                    ...(res?.result?.product?.category?.hierarchyCategories?.map(
                        (category: any) => ({
                            name: category.name,
                            path: `/search/${category.slug}`,
                        })
                    ) || []),
                    {
                        name: res?.result?.product?.name,
                        path: `/product/${slug}`,
                    },
                ]}
            />
            <ProductJsonLd data={res.result} />
            
            <ProductPage productSSR={res.result} />
        </>
    )
}
