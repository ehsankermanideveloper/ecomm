import { Children } from '@/_types'
import { ButtonHTMLAttributes } from 'react'

export type ButtonModal = {
    activeModal?: string
    query?: string
    onClick?: () => void
} & Children &
    ButtonHTMLAttributes<HTMLButtonElement>
