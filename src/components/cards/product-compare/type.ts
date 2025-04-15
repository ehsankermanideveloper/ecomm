import { FormattedPrice } from '@/queries/types'

export type CardProductCompare = {
    id: string
    title: string
    image: string
    discount?: number
    currency?: string
    shipping?: string
    price?: number
    formattedPrice?: FormattedPrice
    colors?: string[]
    rates?: number
    reviews?: number
    favorite?: boolean
    fromPrice?: number
    toPrice?: number
    className?: string
}
