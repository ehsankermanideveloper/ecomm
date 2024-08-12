import { ButtonHTMLAttributes } from 'react'

export type ButtonFavoriteProps = {
    productId?: string
    productInstanceSlug?: string
    productInstanceId?: string
    className?: string
    place: 'page' | 'card'
} & ButtonHTMLAttributes<HTMLButtonElement>
