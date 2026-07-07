import type { SuggestedInstanceProps } from '@/components/product/type'
import type { ReviewContextResult } from './types'

export function mapReviewContextToSuggestedInstance(
    result: ReviewContextResult
): SuggestedInstanceProps {
    const { productInstance: pi, name, model } = result

    return {
        id: pi.id,
        slug: pi.slug,
        uniqueSlug: pi.uniqueSlug,
        name: name.trim(),
        title: name.trim(),
        code: model,
        fieldsValue: pi.fieldsValue.map((fv) => ({
            ...fv,
            option: {
                name: fv.options[0]?.name ?? '',
                value: fv.options[0]?.value ?? '',
            },
        })),
        formattedPrice: pi.formattedPrice,
        gallery: pi.gallery ?? [],
        amount: 0,
        price: Number(pi.formattedPrice?.fixed?.value ?? 0),
        priceUpdatedAt: null,
        store: {
            id: '',
            name: '',
            slug: '',
            description: { html: '' },
            storeSalesCount: 0,
            storeActiveProducts: 0,
            storeActiveProductsInstances: 0,
            address: {
                isActive: false,
                id: '',
                city: { id: '', name: '' },
                state: { isActive: false, id: '', name: '' },
                country: { id: '', name: '' },
            },
        },
        isInFavoriteWishlist: false,
        sku: null,
        productIdentifier: null,
    }
}

export function mapReviewContextProductName(
    result: ReviewContextResult,
    codeLabel: string
): string {
    return `${result.name.trim()} ${codeLabel} ${result.model}`
}
