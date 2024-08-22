import { ButtonHTMLAttributes } from 'react'

export type ButtonFavoriteProps = {
    productId?: string
    productInstanceSlug?: string
    productInstanceId?: string
    className?: string
    place: 'page' | 'card'
    style?: 1 | 2
} & ButtonHTMLAttributes<HTMLButtonElement>
