import { Price } from '@/queries/types'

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
    discount?: number
    review?: {
        avg: number
        count: number
    }
}
