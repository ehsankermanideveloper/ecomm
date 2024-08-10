import { ButtonHTMLAttributes } from 'react'

export type ButtonFavorite = {
    productId?: string
    productInstanceSlug?: string
    productInstanceId?: string
    className?: string
} & ButtonHTMLAttributes<HTMLButtonElement>
