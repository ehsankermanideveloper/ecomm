import { FormattedPrice, Price } from '@/queries/types'

export type CardProduct = {
    image?: string
    colors?: string[]
    title?: string
    currency?: string
    price?: FormattedPrice
    discount?: number
    review?: {
        avg: number
        count: number
    }
}
