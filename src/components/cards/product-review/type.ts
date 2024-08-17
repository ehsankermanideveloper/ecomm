export type CardProductReview = {
    id?: string
    title?: string
    content?: string
    rating?: string
    positivePoints?: string[]
    negativePoints?: string[]
    tags?: string[]
    isVerifiedPurchase?: boolean
    user?: {
        firstName: string
        lastName: string
    }
    galleries?: {
        id: string
        file: {
            mimeType: string
            link: string
            type: 'IMAGE' | 'VIDEO'
        }
    }[]
    reply?: any
}
