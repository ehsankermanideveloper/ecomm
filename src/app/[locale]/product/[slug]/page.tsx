// app/[locale]/product/[slug]/page.tsx

import ProductPage from '@/components/product/pages/productPage'
import { Locale, routing } from '@/i18n/routing'
import { GetProductBySlugResult } from '@/queries/product/useProductData'
import { Response } from '@/queries/types'
import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { notFound } from 'next/navigation'

const apiBase = process.env.NEXT_PUBLIC_API_URL
const SITE_ORIGIN = 'https://4sough.com'

// ---------- کمکی‌ها ----------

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
      },
    )

    if (res.status === 404)
      return { success: false, result: undefined }

    const contentType = res.headers.get('content-type')
    if (!contentType || !contentType.includes('application/json')) {
      return { success: false, result: undefined }
    }

    return res.json()
  } catch {
    return { success: false, result: undefined }
  }
}

// ---------- متادیتا (فقط سئو معمولی، بدون JSON‑LD) ----------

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
    `خرید آنلاین ${p?.name} در افغانستان با بهترین قیمت از چهارسوق. همین‌حالا ${p?.name} مدنظرتان را سفارش دهید.`

  const canonical =
    p?.seoCanonicalTag ||
    (isDefaultLocale ? `/product/${slug}` : `/${locale}/product/${slug}`)

  const follow = isProduction ? p?.seoFollow : false
  const index = isProduction ? p?.seoIndex : false

  const images =
    p?.galleries?.length
      ? p.galleries
          .map((g: any) => g?.file?.link)
          .filter(Boolean)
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
    robots: { follow, index },
    openGraph: {
      type: 'website',
      siteName: '4Sough',
      locale: locale.replace('-', '_'),
      url: canonical,
      title,
      description,
      images: images.map((url) => ({ url, alt: p?.name })),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: images.length ? [images[0]] : [],
    },
    keywords,
  }
}

// ---------- صفحه اصلی + JSON‑LD مطابق داک ایمیل ----------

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

  const product = res.result.product
  const instances = res.result.instances || []
  const suggestedInstance = res.result.suggestedProductInstances?.[0]

  // 1) name: همان چیزی که روی UI به عنوان H1 نشان می‌دهید
  const name = product.name

  // 2) image: اولویت با گالری suggestedInstance، بعد گالری product
  const imagesFromInstance =
    suggestedInstance?.gallery
      ?.map((g: { file: { link: string } }) => g?.file?.link)
      ?.filter(Boolean) || []

  const imagesFromProduct =
    product?.galleries
      ?.map((g: { file: { link: string } }) => g?.file?.link)
      ?.filter(Boolean) || []

  const imageList = imagesFromInstance.length
    ? imagesFromInstance
    : imagesFromProduct

  // اگر فقط یک تصویر هست، طبق داک می‌توانیم string یا array بدهیم
  const image =
    imageList.length === 1 ? imageList[0] : imageList.length ? imageList : undefined

  // 3) aggregateRating: فقط اگر واقعاً روی API / UI داری
  const ratingValue =
    typeof (product as any)?.rating === 'number'
      ? (product as any).rating
      : undefined

  const ratingCount =
    typeof (product as any)?.reviewCount === 'number'
      ? (product as any).reviewCount
      : undefined

  const aggregateRating =
    ratingValue !== undefined && ratingCount !== undefined && ratingCount > 0
      ? {
          '@type': 'AggregateRating',
          bestRating: 5,
          worstRating: 1,
          ratingValue, // عدد، نه رشته
          ratingCount,
        }
      : undefined

  // 4) offers: AggregateOffer بر اساس sellerها
  let offers: any

  if (instances.length > 0) {
    const prices = instances
      .map((s: { price: number }) => s.price)
      .filter((n) => typeof n === 'number')

    if (prices.length > 0) {
      offers = {
        '@type': 'AggregateOffer',
        priceCurrency: 'AFN',
        lowPrice: Math.min(...prices),
        highPrice: Math.max(...prices),
        offerCount: prices.length,
        availability: 'https://schema.org/InStock',
      }
    }
  } else if (typeof suggestedInstance?.price === 'number') {
    // اگر فقط یک قیمت داری، باز هم AggregateOffer با low/high یکسان
    offers = {
      '@type': 'AggregateOffer',
      priceCurrency: 'AFN',
      lowPrice: product?.formattedPrice?.min?.value,
      highPrice: product?.formattedPrice?.max?.value,
      offerCount: 1,
      availability: 'https://schema.org/InStock',
    }
  }

  const productJsonLd: Record<string, any> = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name,
    ...(image && { image }),
    ...(aggregateRating && { aggregateRating }),
    ...(offers && { offers }),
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
