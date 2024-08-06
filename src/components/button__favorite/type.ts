import { ButtonHTMLAttributes } from 'react'

export type ButtonFavorite = {
    favorite?: boolean
    productId?: string
    productSlug?: string
    className?: string
} & ButtonHTMLAttributes<HTMLButtonElement>
