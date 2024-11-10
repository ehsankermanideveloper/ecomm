import { FormattedPrice, Price } from '@/queries/types'

export type CardProduct = {
    image?: string
    colors?: string[]
    title?: string
    currency?: string
    price?: {
        min: Price | null
        max: Price | null
        fixed: Price | null
    }
    formattedPrice: FormattedPrice
    discount?: number
    review?: {
        avg: number
        count: number
    }
}
