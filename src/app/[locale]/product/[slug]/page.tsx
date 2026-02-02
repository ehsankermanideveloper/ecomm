// app/[locale]/product/[slug]/page.tsx

import ProductPage from '@/components/product/pages/productPage'
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd'
import { ProductJsonLd } from '@/components/seo/ProductJsonLd'
import { Locale, routing } from '@/i18n/routing'
import { altLang } from '@/lib/altLang'
import { GetProductBySlugResult } from '@/queries/product/useProductData'
import { Response } from '@/queries/types'
import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { notFound } from 'next/navigation'

const apiBase = process.env.NEXT_PUBLIC_API_URL
const SITE_ORIGIN = 'https://4sough.com'

function stripHtml(input?: string | { html?: string } | null): string {
    if (!input) return ''
    const html = typeof input === 'string' ? input : input?.html ?? ''
    return html
        .replace(/<[^>]*>/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()
}

function toAFN(value?: number | string | null): string | undefined {
    if (value === 0 || value) return String(value)
}

// ---------- data fetching ----------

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
    } catch {
        return { success: false, result: undefined }
    }
}

// ---------- JSON-LD builder ----------

// function buildProductJsonLd(params: {
//     p: any
//     suggestedInstance: any
//     sellers: any[]
//     locale: Locale
//     slug: string
// }) {
//     const { p, suggestedInstance, sellers, locale, slug } = params

//     if (!p) return null

//     const brandName = p?.brand?.name || p?.brand?.title
//     const model = p?.modelName || undefined

//     const galleryFromInstance =
//         suggestedInstance?.gallery
//             ?.map((g: { file: { link: string } }) => g?.file?.link)
//             ?.filter(Boolean) || []

//     const galleryFromProduct =
//         p?.galleries
//             ?.map((g: { file: { link: string } }) => g?.file?.link)
//             ?.filter(Boolean) || []

//     const images = (
//         galleryFromInstance.length ? galleryFromInstance : galleryFromProduct
//     ).slice(0, 5)

//     // rating واقعی یا حذف کل aggregateRating
//     const ratingValue = typeof p?.rating === 'number' ? p.rating : undefined
//     const reviewCount =
//         typeof p?.reviewCount === 'number' ? p.reviewCount : undefined

//     const aggregateRating =
//         ratingValue && reviewCount
//             ? {
//                   '@type': 'AggregateRating',
//                   ratingValue: ratingValue.toFixed(1),
//                   reviewCount,
//               }
//             : undefined

//     let offers: any

//     if (sellers.length > 0) {
//         const prices = sellers
//             .map((s: { price: number }) => s.price)
//             .filter((n) => typeof n === 'number')

//         if (prices.length > 0) {
//             offers = {
//                 '@type': 'AggregateOffer',
//                 priceCurrency: 'AFN',
//                 lowPrice: Math.min(...prices),
//                 highPrice: Math.max(...prices),
//                 offerCount: sellers.length,
//                 availability: 'https://schema.org/InStock',
//                 offers: sellers.map(
//                     (seller: { price: number; store: { name: string } }) => ({
//                         '@type': 'Offer',
//                         price: toAFN(seller.price),
//                         priceCurrency: 'AFN',
//                         availability: 'https://schema.org/InStock',
//                         seller: {
//                             '@type': 'Organization',
//                             name: seller.store?.name || 'فروشنده ناشناس',
//                         },
//                         url: `${SITE_ORIGIN}/${locale}/product/${slug}`,
//                     })
//                 ),
//             }
//         }
//     } else if (suggestedInstance?.price) {
//         offers = {
//             '@type': 'Offer',
//             priceCurrency: 'AFN',
//             price: toAFN(suggestedInstance.price),
//             availability: 'https://schema.org/InStock',
//             url: `${SITE_ORIGIN}/${locale}/product/${slug}`,
//         }
//     }

//     return {
//         '@context': 'https://schema.org',
//         '@type': 'Product',
//         name: `${p.name}${model ? ` مدل ${model}` : ''}${brandName ? ` برند ${brandName}` : ''}`,
//         sku: p?.sku || suggestedInstance?.sku || undefined,
//         mpn: p?.modelName || undefined,
//         ...(brandName && { brand: { '@type': 'Brand', name: brandName } }),
//         ...(model && { model }),
//         category: p?.category?.name,
//         description: stripHtml(p?.description as any).slice(0, 300),
//         image: images,
//         url: `${SITE_ORIGIN}/${locale}/product/${slug}`,
//         ...(aggregateRating && { aggregateRating }),
//         ...(offers && { offers }),
//     }
// }

// ---------- generateMetadata (فقط متا، بدون JSON-LD) ----------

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

    // const p = res.result.product
    // const suggestedInstance = res.result.suggestedProductInstances?.[0]
    // const sellers = res.result.instances || []

    // const productJsonLd = buildProductJsonLd({
    //   p,
    //   suggestedInstance,
    //   sellers,
    //   locale,
    //   slug,
    // })

    return (
        <>
            {/* {productJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(productJsonLd).replace(/</g, '\\u003c'),
          }}
        />
      )} */}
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
            <ProductJsonLd product={res?.result?.product} />

            <div>
                <ProductPage productSSR={res.result} />
            </div>
        </>
    )
}
