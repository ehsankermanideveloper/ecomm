import { Locale, routing } from '@/i18n/routing'
import { GetProductBySlugResult } from '@/queries/product/useProductData'
import { Response } from '@/queries/types'
import { getTranslations } from 'next-intl/server'
import NotFoundPage from '../../not-found'
import ProductPage from '@/components/product/pages/ProductPage'

const apiBase = process.env.NEXT_PUBLIC_API_URL

export async function generateStaticParams() {
    const res = await fetch(`${apiBase}/v1/market/cache`, {
        headers: { 'accept-language': 'fa-AF' },
    }).then((r) => r.json())
    const locales = routing?.locales

    return res?.result?.flatMap((product: { slug: string }) => {
        return locales.map((locale) => ({
            slug: product.slug,
            locale,
        }))
    })
}

async function getProductData({
    slug,
    locale,
}: {
    slug: string
    locale: Locale
}): Promise<Response<GetProductBySlugResult>> {
    const headers = new Headers()

    // headers.set('Accept-Language', locale)

    const res = await fetch(`${apiBase}/v1/market/product/by-slug/${slug}`, {
        headers,
        next: { revalidate: 60 * 60, tags: ['product'] },
    })

    return res?.json()
}

export async function generateMetadata({
    params,
}: {
    params: { slug: string; locale: string }
}) {
    const t = await getTranslations()
    const product = await getProductData({
        slug: params?.slug,
        locale: params?.locale as Locale,
    })

    if (!product?.result) {
        return {
            title: t('not-found-page-title'),
            description: t('not-found-page-content'),
        }
    }

    // Extract highlights from product data
    const highlights = product.result.product.highlights || []
    const highlightsString = highlights.join(' • ')

    // Extract keywords from product data
    const keywords = [
        product.result.product.name,
        ...highlights,
        ...(product.result.product.keywords || []),
        product.result.product.category?.name,
        product.result.product.brand?.name,
        '4sough',
        'online store',
        'shop',
        'ecommerce'
    ].filter(Boolean)

    return {
        title: `${product.result.product.name} | 4sough`,
        description:
            product.result.product.description ||
            'Check out this product on My Store.',
        openGraph: {
            title: `${product.result.product.name} | 4sough`,
            description:
                product.result.product.description ||
                'Check out this product on My Store.',
            images: product.result.product.galleries?.[0]?.file?.link
                ? [
                      product.result.product.galleries.map(
                          (image) => image.file?.link
                      ),
                  ]
                : [],
        },
        // Add product highlights as keywords
        keywords: keywords,
        // Add additional metadata for product highlights
        other: {
            'product:highlights': highlightsString,
        }
    }
}

export default async function ProductPageComponent({
    params,
}: {
    params: { slug: string; locale: string }
}) {
    const product = await getProductData({
        slug: params?.slug,
        locale: params?.locale as Locale,
    })

    if (!product?.result) {
        return <NotFoundPage />
    }

    return <ProductPage product={product.result} />
}
