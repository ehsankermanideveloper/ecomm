export type AddReviewBodyType = {
    title: string
    content: string
    rating: number
    positivePoints: string[]
    negativePoints: string[]
    tags: string[]
    isAnonymous: boolean
    gallery: { fileId: string }[]
    productInstanceId: string
}

export type RatingReviewResultType = {
    avg: number
    total: number
    ratings: {
        rate: number
        count: number
        percent: number
    }[]
}

export type AddReviewResultType = null
