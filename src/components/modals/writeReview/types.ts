import type { FieldsValueProduct, Galleries } from '@/components/product/type'
import type { FormattedPrice } from '@/queries/types'

export type ReviewContextFieldValue = Omit<FieldsValueProduct, 'option'> & {
    options: FieldsValueProduct['options']
}

export type ReviewContextProductInstance = {
    id: string
    slug: string
    uniqueSlug: string
    fieldsValue: ReviewContextFieldValue[]
    formattedPrice: FormattedPrice
    gallery: Galleries[]
}

/** Flags from review-context API — control purchase eligibility and rating UI */
export type ReviewContextFlags = {
    hasPurchased: boolean
    canSubmitRating: boolean
}

export type ReviewContextResult = {
    productId: string
    name: string
    model: string
    productInstance: ReviewContextProductInstance
} & ReviewContextFlags
