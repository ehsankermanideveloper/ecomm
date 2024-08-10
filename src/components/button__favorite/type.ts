import { ButtonHTMLAttributes } from 'react'

export type ButtonFavorite = {
    favorite?: boolean
    productInstanceId?: string
    className?: string
} & ButtonHTMLAttributes<HTMLButtonElement>
