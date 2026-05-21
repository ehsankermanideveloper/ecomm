import type { FormattedPrice } from '@/queries/types'
import type { UserReviewsResultType } from '@/queries/reviews/useUserReviews'
import type { SuggestedInstanceProps } from '@/components/product/type'
import type {
    ModalWriteReviewInitialProduct,
    ModalWriteReviewInitialReview,
} from '@/components/modals/writeReview'

export function mapReviewFieldsValueToSuggestedFields(
    review: UserReviewsResultType
): SuggestedInstanceProps['fieldsValue'] {
    return (
        review.productInstance?.fieldsValue?.map((fieldValue, index) => ({
            id: fieldValue?.id ?? String(index),
            fieldId: fieldValue?.fieldId ?? fieldValue?.field?.id ?? '',
            field: {
                name: fieldValue?.field?.name ?? '',
                fieldName: fieldValue?.field?.fieldName ?? '',
                affectPrice: fieldValue?.field?.affectPrice ?? false,
            },
            value: fieldValue?.value ?? fieldValue?.option?.value ?? '',
            type:
                fieldValue?.type === 'color' ||
                fieldValue?.type === 'multi_select' ||
                fieldValue?.type === 'text'
                    ? fieldValue.type
                    : 'select',
            options: [
                {
                    name:
                        fieldValue?.option?.name ??
                        fieldValue?.option?.value ??
                        fieldValue?.value ??
                        '',
                    value:
                        fieldValue?.option?.value ??
                        fieldValue?.option?.name ??
                        fieldValue?.value ??
                        '',
                },
            ],
            option: {
                name:
                    fieldValue?.option?.name ??
                    fieldValue?.option?.value ??
                    fieldValue?.value ??
                    '',
                value:
                    fieldValue?.option?.value ??
                    fieldValue?.option?.name ??
                    fieldValue?.value ??
                    '',
            },
        })) ?? []
    )
}

export function formatReviewAttributes(review: UserReviewsResultType): string {
    const attrs = review.productInstance?.fieldsValue ?? []
    return attrs
        .map((attr) => {
            const label = attr?.field?.name ?? ''
            const value =
                attr?.option?.name ?? attr?.option?.value ?? attr?.value ?? ''
            return label || value ? `${label}: ${String(value).trim()}` : ''
        })
        .filter(Boolean)
        .join(' — ')
}

export function mapReviewPriceToFormattedPrice(
    price?: {
        min?: {
            value?: number
            currency?: { name?: string; symbol?: string }
        } | null
        max?: {
            value?: number
            currency?: { name?: string; symbol?: string }
        } | null
        fixed?: {
            value?: number
            currency?: { name?: string; symbol?: string }
        } | null
    } | null
): FormattedPrice | undefined {
    if (!price) return undefined

    const mapItem = (
        item?: {
            value?: number
            currency?: { name?: string; symbol?: string }
        } | null
    ) =>
        item?.value != null
            ? {
                  value: item.value,
                  currency: {
                      name: item.currency?.name ?? '',
                      symbol: item.currency?.symbol ?? '',
                  },
              }
            : null

    const fixed = mapItem(price.fixed)
    const min = mapItem(price.min)
    const max = mapItem(price.max)

    if (!fixed && !min && !max) return undefined

    return { fixed, min, max }
}

export function getReviewDisplayPrice(
    review: UserReviewsResultType
): FormattedPrice | undefined {
    const orderItemPrice = mapReviewPriceToFormattedPrice(
        review.orderItem?.totalPrice
    )
    if (orderItemPrice) return orderItemPrice

    const productPrice = mapReviewPriceToFormattedPrice(review.product?.price)
    if (!productPrice) return undefined

    if (!productPrice.fixed && productPrice.min) {
        return { ...productPrice, fixed: productPrice.min }
    }
    return productPrice
}

export function mapReviewToInitialProductData(
    review: UserReviewsResultType
): ModalWriteReviewInitialProduct {
    const preview: Partial<SuggestedInstanceProps> = {
        id: review.product?.id ?? review.productInstance?.id ?? '',
        title: `${review?.product?.name} ${review.product?.code}`,
        name: `${review.product?.name} ${review?.product?.code}`,
        gallery: review.product?.galleries?.map((g, i) => ({
            id: g?.id ?? String(i),
            file: { link: g?.file?.link ?? '' },
        })) as SuggestedInstanceProps['gallery'],
        store: review.store?.name
            ? ({ name: review.store.name } as SuggestedInstanceProps['store'])
            : undefined,
        fieldsValue: mapReviewFieldsValueToSuggestedFields(review),
        formattedPrice: getReviewDisplayPrice(
            review
        ) as SuggestedInstanceProps['formattedPrice'],
    }

    return {
        productInstanceId:
            review.product?.id ?? review.productInstance?.id ?? '',
        productId: review.product?.id ?? '',
        preview,
    }
}

export function mapReviewToInitialReviewData(
    review: UserReviewsResultType
): ModalWriteReviewInitialReview | undefined {
    if (!review.id) return undefined

    const existingGallery =
        review.galleries
            ?.map((g, i) => {
                const file = g.file
                const link =
                    (typeof file?.link === 'string' && file.link) ||
                    (typeof file?.url === 'string' && file.url) ||
                    (typeof g.link === 'string' && g.link) ||
                    (typeof g.url === 'string' && g.url) ||
                    ''
                if (!link) return null
                return {
                    id: g.id ?? `${review.id}-gallery-${i}`,
                    link,
                }
            })
            .filter((x): x is { id: string; link: string } => x != null) ?? []

    return {
        reviewId: review.id,
        title: review.title ?? '',
        content: review.content ?? '',
        rating: Number(review.rating ?? 0) || 0,
        positivePoints: review.positivePoints ?? [],
        negativePoints: review.negativePoints ?? [],
        tags: review.tags ?? [],
        isAnonymous: review.isAnonymous ?? false,
        existingGallery:
            existingGallery.length > 0 ? existingGallery : undefined,
    }
}
