import { Locale, routing } from '@/i18n/routing'
import { GetProductBySlugResult } from '@/queries/product/useProductData'
import { Response } from '@/queries/types'
import { getTranslations } from 'next-intl/server'
import { notFound } from 'next/navigation'
import ProductPage from '@/components/product/pages/productPage'
import { Metadata } from 'next'

const apiBase = process.env.NEXT_PUBLIC_API_URL
const SITE_ORIGIN = process.env.NEXT_PUBLIC_SITE_URL || 'https://4sough.com'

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

export async function generateStaticParams() {
    try {
        const res = await fetch(`${apiBase}/v1/market/cache`, {
            headers: { 'accept-language': 'fa-AF' },
            next: { revalidate: 60 * 60, tags: ['product'] },
        })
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

        if (res.status === 404) return { success: false, result: undefined }

        const contentType = res.headers.get('content-type')
        if (!contentType || !contentType.includes('application/json')) {
            return { success: false, result: undefined }
        }
        return res.json()
    } catch (error) {
        return { success: false, result: undefined }
    }
}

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
        return {
            title: t('not-found-page-title'),
            description: stripHtml(t('not-found-page-content')),
            alternates: { canonical },
            robots: { index: false, follow: false },
        }
    }

    const brandName = p.brand?.name || p.brand?.title || ''
    const model = p.modelName ? ` مدل ${p.modelName}` : ''
    const baseTitle = ` ${p.name}${model}${brandName ? ` برند ${brandName}` : ''}`
    const title = `${baseTitle} | خرید آنلاین 4Sough`
    const descriptionSource =
        stripHtml(p.description as any) ||
        (Array.isArray(p.highlights) ? p.highlights.join(' • ') : '') ||
        'خرید آنلاین با ارسال قاصد و ضمانت اصالت.'
    const description = truncate(descriptionSource, 165)
    const images = p.galleries?.length
        ? p.galleries
              .slice(0, 4)
              .map((g) => ({ url: g.file?.link, alt: title }))
        : []
    const keywords = [
        p.name,
        ...(Array.isArray(p.highlights) ? p.highlights : []),
        ...(p.keywords || []),
        p.category?.name,
        brandName,
        '4sough',
        'online store',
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
            locale: locale.replace('-', '_'),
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

export default async function ProductPageComponent({
    params,
}: {
    params: { slug: string; locale: Locale }
}) {
    const { slug, locale } = params
    const res = await getProductData({ slug, locale })

    if (!res?.result) {
        notFound()
    }

    const p = res.result.product
    const brandName = p?.brand?.name || p?.brand?.title || undefined
    const model = p?.modelName || undefined

    const productJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: `${p.name}${model ? ` مدل ${model}` : ''}${brandName ? ` برند ${brandName}` : ''}`,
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
            <ProductPage productSSR={res.result} />

            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(productJsonLd),
                }}
            />
        </div>
    )
}
