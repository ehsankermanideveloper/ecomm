import { GetProductBySlugResult } from '@/queries/product/useProductData'
import { getLocale } from 'next-intl/server'
import type { WithContext, Product, AggregateOffer } from 'schema-dts'

const baseUrl = 'https://4sough.com'

const CURRENCY_ISO = 'AFN'

interface IProductJsonLd {
    product: GetProductBySlugResult['product']
}

export async function ProductJsonLd({ product }: IProductJsonLd) {
    const locale = await getLocale()

    const productUrl = `${baseUrl}/${locale}/product/${product.id}`

    const images =
        product.galleries && product.galleries.length > 0
            ? product.galleries.map((g) => g.file.link)
            : undefined

    const jsonLd: WithContext<Product> = {
        '@context': 'https://schema.org',
        '@type': 'Product',
        '@id': productUrl,
        name: product.name,
        description: product.description?.html
            ? stripHtml(product.description.html)
            : undefined,
        image: images,
        sku: typeof product.sku === 'string' ? product.sku : product.sku?.toString(),
        brand: product.brand
            ? {
                  '@type': 'Brand',
                  name: product.brand.title,
              }
            : undefined,
    }

    /** -------------------------
     * AggregateOffer
     * ------------------------ */
    if (product.formattedPrice?.min && product.formattedPrice?.max) {
        jsonLd.offers = {
            '@type': 'AggregateOffer',
            priceCurrency: CURRENCY_ISO,
            lowPrice: product.formattedPrice.min.value,
            highPrice: product.formattedPrice.max.value,
            offerCount: 1,
            availability:
                Number(product.formattedPrice.min.value) > 0
                    ? 'https://schema.org/InStock'
                    : 'https://schema.org/OutOfStock',
        } satisfies AggregateOffer
    }

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
                __html: JSON.stringify(jsonLd),
            }}
        />
    )
}

/**
 * حذف HTML برای schema (خیلی مهم)
 */
function stripHtml(html: string): string {
    return html.replace(/<[^>]*>/g, '').trim()
}
