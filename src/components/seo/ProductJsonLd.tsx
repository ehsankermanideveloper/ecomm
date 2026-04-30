import { GetProductBySlugResult } from '@/queries/product/useProductData'
import getRatingReviews from '@/queries/useReviews/getRatingReviews'
import type {
    AggregateOffer,
    AggregateRating,
    Offer,
    Product,
    WithContext,
} from 'schema-dts'

const CURRENCY = 'AFN'
const BEST_RATING = 5
const WORST_RATING = 1

const IN_STOCK = 'https://schema.org/InStock'
const OUT_OF_STOCK = 'https://schema.org/OutOfStock'

interface IProductJsonLd {
    data: GetProductBySlugResult
}

export async function ProductJsonLd({ data }: IProductJsonLd) {
    const product = data?.product
    const suggestedInstance = data?.suggestedProductInstances?.[0]

    if (!product || !suggestedInstance) return null

    /**
     * =========================
     * IMAGE (absolute URL) & RATING
     * =========================
     */
    const images = suggestedInstance.gallery?.length
        ? suggestedInstance.gallery
              .map((g) => g?.file?.link)
              .filter((l): l is string => typeof l === 'string')
        : undefined

    let aggregateRating: AggregateRating | undefined
    try {
        const reviews = await getRatingReviews(suggestedInstance.slug)
        const ratingValue = reviews?.result?.avg
        const ratingCount = reviews?.result?.total
        if (
            typeof ratingValue === 'number' &&
            typeof ratingCount === 'number' &&
            ratingCount > 0
        ) {
            aggregateRating = {
                '@type': 'AggregateRating',
                bestRating: BEST_RATING,
                worstRating: WORST_RATING,
                ratingValue,
                ratingCount,
            }
        }
    } catch {
        // schema must never break page
    }

    /**
     * =========================
     * SELLERS & PRICE
     * =========================
     * Collect all prices from both data.instances and data.suggestedProductInstances
     * to find the min and max price
     */

    // Start with instances as sellers
    const sellers = Array.isArray(data.instances) ? [...data.instances] : []

    // Get the primary price: use discounted price if available, otherwise use regular price
    const discountedValue =
        suggestedInstance.formattedPrice?.afterDiscount?.value
    const primaryPrice =
        typeof discountedValue === 'number' && Number.isFinite(discountedValue)
            ? discountedValue
            : typeof discountedValue === 'string'
              ? Number(discountedValue)
              : suggestedInstance.price ?? 0

    // Add suggestedInstance to sellers
    sellers.push({
        ...suggestedInstance,
        price: primaryPrice,
    })

    // Collect ALL prices from both instances and suggestedProductInstances
    const allPrices: number[] = []

    // Helper to get numeric price from instance
    const getNumericPrice = (instance: {
        formattedPrice?: { afterDiscount?: { value?: string | number } }
        price?: number | string
    }): number | undefined => {
        const discount = instance.formattedPrice?.afterDiscount?.value
        if (typeof discount === 'number' && Number.isFinite(discount))
            return discount
        if (typeof discount === 'string') {
            const num = Number(discount)
            if (Number.isFinite(num)) return num
        }
        if (
            typeof instance.price === 'number' &&
            Number.isFinite(instance.price)
        )
            return instance.price
        if (typeof instance.price === 'string') {
            const num = Number(instance.price)
            if (Number.isFinite(num)) return num
        }
        return undefined
    }

    // Add prices from data.instances
    if (Array.isArray(data.instances)) {
        data.instances.forEach((instance) => {
            const price = getNumericPrice(instance)
            if (price !== undefined && price > 0) {
                allPrices.push(price)
            }
        })
    }

    // Add prices from data.suggestedProductInstances
    if (Array.isArray(data.suggestedProductInstances)) {
        data.suggestedProductInstances.forEach((instance) => {
            const price = getNumericPrice(instance)
            if (price !== undefined && price > 0) {
                allPrices.push(price)
            }
        })
    }

    const hasPrice = allPrices.length > 0

    const availability = suggestedInstance?.amount > 0 ? IN_STOCK : OUT_OF_STOCK

    const lowPrice = hasPrice ? Math.min(...allPrices) : undefined
    const highPrice = hasPrice ? Math.max(...allPrices) : undefined
    const offerCount = sellers.length

    /**
     * =========================
     * OFFERS BLOCK
     * =========================
     */
    let offers: AggregateOffer | Offer
    if (hasPrice) {
        offers = {
            '@type': 'AggregateOffer',
            priceCurrency: CURRENCY,
            lowPrice,
            highPrice,
            offerCount,
            availability,
        }
    } else {
        offers = {
            '@type': 'Offer',
            availability,
        }
    }

    /**
     * =========================
     * FINAL JSON-LD
     * =========================
     */
    const jsonLd: WithContext<Product> = {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: `${product?.name}  کد${product?.code}`,
        ...(images?.length ? { image: images } : {}),
        ...(aggregateRating ? { aggregateRating } : {}),
        offers,
    }

    const safeJsonLd = JSON.stringify(jsonLd).replace(/</g, '\\u003c')

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
                __html: safeJsonLd,
            }}
        />
    )
}
