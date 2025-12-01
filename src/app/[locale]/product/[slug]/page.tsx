import { Locale, routing } from '@/i18n/routing'
import { GetProductBySlugResult } from '@/queries/product/useProductData'
import { Response } from '@/queries/types'
import { getTranslations } from 'next-intl/server'
import NotFoundPage from '../../not-found'
import ProductPage from '@/components/product/pages/productPage'
import ServerProductPage from '@/components/product/pages/productPage/ServerProductPage'
import ProductPageSkeleton from '@/components/product/pages/productPage/ProductPageSkeleton'
import ClientSideOnly from '@/components/ClientSideOnly'
import { Metadata } from 'next'
import { Suspense } from 'react'

const apiBase = process.env.NEXT_PUBLIC_API_URL
const SITE_ORIGIN = process.env.NEXT_PUBLIC_SITE_URL || 'https://4sough.com'

// ---------- helpers
function stripHtml(input?: string | { html?: string } | null): string {
    if (!input) return ''
    const html = typeof input === 'string' ? input : input?.html ?? ''
    return html
        .replace(/<[^>]*>/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()
}

function truncate(input: string, max = 160): string {
    if (input.length <= max) return input
    return input.slice(0, max - 1).trimEnd() + '…'
}

function toAFN(value?: number | string | null): string | undefined {
    if (value === 0 || value) return String(value)
}

// ---------- data
export async function generateStaticParams() {
    try {
        const res = await fetch(`${apiBase}/v1/market/cache`, {
            headers: { 'accept-language': 'fa-AF' },
            next: { revalidate: 60 * 60, tags: ['product'] },
        })

        // بررسی وضعیت پاسخ
        if (!res.ok) {
            console.error(`API returned status ${res.status} for market/cache`)
            return []
        }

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

async function getProductData({
    slug,
    locale,
}: {
    slug: string
    locale: Locale
}): Promise<Response<GetProductBySlugResult>> {
    const headers = new Headers()
    headers.set('Accept-Language', locale)

    try {
        const res = await fetch(
            `${apiBase}/v1/market/product/by-slug/${slug}`,
            {
                headers,
                next: { revalidate: 60 * 60, tags: ['product'] },
            }
        )

        // بررسی نوع محتوا
        const contentType = res.headers.get('content-type')
        if (!contentType || !contentType.includes('application/json')) {
            console.error(
                `API returned non-JSON response for slug: ${slug}, content-type: ${contentType}`
            )
            return { success: false, result: undefined }
        }

        return res.json()
    } catch (error) {
        console.error(`Error fetching product data for slug: ${slug}`, error)
        return { success: false, result: undefined }
    }
}

// ---------- metadata
export async function generateMetadata({
    params,
}: {
    params: { slug: string; locale: Locale }
}): Promise<Metadata> {
    const t = await getTranslations()
    const { slug, locale } = params

    // Canonical
    const isDefaultLocale = locale === routing.defaultLocale
    const canonical = isDefaultLocale
        ? `/product/${slug}`
        : `/${locale}/product/${slug}`

    const productRes = await getProductData({ slug, locale })
    const p = productRes?.result?.product

    if (!p) {
        const title = t('not-found-page-title')
        const description = stripHtml(t('not-found-page-content'))
        return {
            title,
            description,
            alternates: {
                canonical,
                languages: {
                    fa: `${SITE_ORIGIN}/`,
                    'fa-AF': `${SITE_ORIGIN}/`,
                    ps: `${SITE_ORIGIN}/ps/`,
                    'ps-AF': `${SITE_ORIGIN}/ps/`,
                    en: `${SITE_ORIGIN}/en/`,
                    'en-AF': `${SITE_ORIGIN}/en/`,
                    'x-default': `${SITE_ORIGIN}/`,
                },
            },
        }
    }

    // Construct title using your available fields
    const brandName = p.brand?.name || p.brand?.title || ''
    const model = p.modelName ? ` مدل ${p.modelName}` : ''
    const baseTitle = ` ${p.name}${model}${brandName ? ` برند ${brandName}` : ''}`
    const title = `${baseTitle} | خرید آنلاین 4Sough`

    // Description: prefer product description, otherwise highlights or safe fallback
    const descriptionSource =
        stripHtml(p.description as any) ||
        (Array.isArray(p.highlights) ? p.highlights.join(' • ') : '') ||
        'خرید آنلاین با ارسال قاصد و ضمانت اصالت.'
    const description = truncate(descriptionSource, 165)

    // Images (OG/Twitter): flatten, don’t nest arrays
    const images = p.galleries?.length
        ? p.galleries.slice(0, 4).map((g) => ({
              url: g.file?.link,
              alt: `${p.name}${model ? ` ${model}` : ''}${brandName ? ` ${brandName}` : ''}`,
          }))
        : []

    // Keywords (optional; harmless but low impact)
    const keywords = [
        p.name,
        ...(Array.isArray(p.highlights) ? p.highlights : []),
        ...(p.keywords || []),
        p.category?.name,
        brandName,
        '4sough',
        'online store',
        'shop',
        'ecommerce',
    ].filter(Boolean) as string[]

    return {
        metadataBase: new URL(SITE_ORIGIN),
        title,
        description,
        alternates: {
            canonical,
            languages: {
                fa: `${SITE_ORIGIN}/product/${slug}`,
                'fa-AF': `${SITE_ORIGIN}/product/${slug}`,
                ps: `${SITE_ORIGIN}/ps/product/${slug}`,
                'ps-AF': `${SITE_ORIGIN}/ps/product/${slug}`,
                en: `${SITE_ORIGIN}/en/product/${slug}`,
                'en-AF': `${SITE_ORIGIN}/en/product/${slug}`,
                'x-default': `${SITE_ORIGIN}/product/${slug}`,
            },
        },
        openGraph: {
            type: 'website',
            siteName: '4Sough',
            locale: locale.replace('-', '_'), // e.g., fa-AF -> fa_AF
            url: canonical,
            title,
            description,
            images,
        },
        twitter: {
            card: 'summary_large_image',
            title,
            description,
            images: images?.[0]?.url ? [images[0].url] : [],
        },
        keywords,
        other: {
            'product:highlights': Array.isArray(p.highlights)
                ? p.highlights.join(' • ')
                : '',
        },
    }
}

// ---------- page
export default async function ProductPageComponent({
    params,
}: {
    params: { slug: string; locale: Locale }
}) {
    const { slug, locale } = params
    const res = await getProductData({ slug, locale })

    if (!res?.result) {
        return <NotFoundPage />
    }

    const p = res?.result?.product
    const brandName = p?.brand?.name || p?.brand?.title || undefined
    const model = p?.modelName || undefined

    // Build Product JSON-LD (search-friendly, optional but recommended)
    const productJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: `${p.name}${model ? ` مدل ${model}` : ''}${
            brandName ? ` برند ${brandName}` : ''
        }`,
        sku: p?.sku || undefined,
        brand: brandName ? { '@type': 'Brand', name: brandName } : undefined,
        model: model,
        category: p?.category?.name,
        description: stripHtml(p?.description as any),
        image:
            p?.galleries?.map((g) => g?.file?.link).filter(Boolean) ??
            undefined,
        offers: {
            '@type': 'Offer',
            priceCurrency: 'AFN',
            price:
                toAFN(res.result.suggestedProductInstances?.[0]?.price) ||
                undefined,
            availability: 'https://schema.org/InStock',
            url: `${SITE_ORIGIN}/${locale}/product/${slug}`,
        },
    }

    return (
        <div className="">
            {/* For non-JS browsers, show static UI */}
            <noscript>
                <ServerProductPage productSSR={res.result} />
            </noscript>

            <Suspense fallback={<ProductPageSkeleton />}>
                <ProductPage productSSR={res.result} />
            </Suspense>

            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(productJsonLd),
                }}
            />
        </div>
    )
}
