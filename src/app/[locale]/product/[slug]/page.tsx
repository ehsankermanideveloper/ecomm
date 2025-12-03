import { Locale, routing } from '@/i18n/routing'
import { GetProductBySlugResult } from '@/queries/product/useProductData'
import { Response } from '@/queries/types'
import { getTranslations } from 'next-intl/server'
import NotFoundPage from '../../not-found'
import ServerProductPage from '@/components/product/pages/productPage/ServerProductPage'
import ProductPageClientShell from '@/components/product/pages/productPage/ProductPageClientShell'
import { Metadata } from 'next'
import ContainerPrimary from '@/components/containers/primary'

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

// ---------- data & metadata (بدون تغییر)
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
        }
    }

    const brandName = p.brand?.name || p.brand?.title || ''
    const model = p.modelName ? ` مدل ${p.modelName}` : ''
    const baseTitle = ` ${p.name}${model}${brandName ? ` برند ${brandName}` : ''}`
    const title = `${baseTitle} | خرید آنلاین 4Sough`
    const description = truncate(
        stripHtml(p.description as any) ||
            (Array.isArray(p.highlights) ? p.highlights.join(' • ') : '') ||
            'خرید آنلاین',
        165
    )
    const images = p.galleries?.length
        ? p.galleries
              .slice(0, 4)
              .map((g) => ({ url: g.file?.link, alt: title }))
        : []

    return {
        metadataBase: new URL(SITE_ORIGIN),
        title,
        description,
        alternates: { canonical, languages: {} }, // (خلاصه کردم، کد خودت اوکیه)
        openGraph: {
            type: 'website',
            locale: locale.replace('-', '_'),
            url: canonical,
            title,
            description,
            images,
        },
    }
}

// ---------- page component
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

    const productSSR = res.result
    const p = productSSR.product
    const brandName = p?.brand?.name || p?.brand?.title || undefined
    const model = p?.modelName || undefined

    const productJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: `${p.name}${model ? ` مدل ${model}` : ''}${brandName ? ` برند ${brandName}` : ''}`,
        description: stripHtml(p?.description as any),
        image: p?.galleries?.map((g) => g?.file?.link).filter(Boolean),
        offers: {
            '@type': 'Offer',
            priceCurrency: 'AFN',
            price: toAFN(res.result.suggestedProductInstances?.[0]?.price),
            availability: 'https://schema.org/InStock',
            url: `${SITE_ORIGIN}/${locale}/product/${slug}`,
        },
    }

    return (
        <ContainerPrimary>
            {/* SSR / No-JS View: همیشه رندر می‌شود تا SEO و کاربران بدون JS محتوا را ببینند */}
            <div id="ssr-product-fallback" suppressHydrationWarning>
                <ServerProductPage productSSR={res.result} />
            </div>

            {/* Interactive View: فقط در کلاینت مانت می‌شود */}
            <ProductPageClientShell productSSR={res.result} />

            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(productJsonLd),
                }}
            />
        </ContainerPrimary>
    )
}
