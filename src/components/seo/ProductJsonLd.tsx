import { getLocale } from 'next-intl/server'
import type { WithContext, Product } from 'schema-dts'

const baseUrl = 'https://4sough.com'

interface IProductJsonLd {
    product: any
}

export async function ProductJsonLd({ product }: IProductJsonLd) {
    const locale =await getLocale()

    const jsonLd: WithContext<Product> = {
        '@context': 'https://schema.org',
        '@type': 'Product',
        '@id': `${baseUrl}/${locale}/product/${product.slug}`,
        name: product.title[locale],
        description: product.description[locale],
        image: product.images.map((img: any) => img.url),
        sku: product.sku,
        brand: {
            '@type': 'Brand',
            name: product.brand,
        },
        offers: {
            '@type': 'Offer',
            url: `${baseUrl}/${locale}/product/${product.slug}`,
            priceCurrency: product.currency,
            price: product.price,
            availability: product.inStock
                ? 'https://schema.org/InStock'
                : 'https://schema.org/OutOfStock',
            itemCondition: 'https://schema.org/NewCondition',
        },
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
