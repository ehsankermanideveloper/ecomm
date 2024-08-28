export type CardProduct = {
    image?: string
    colors?: string[]
    title?: string
    currency?: string
    price?: {
        min: number
        max: number
    }
    discount?: number
    review?: {
        avg: number
        count: number
    }
}
