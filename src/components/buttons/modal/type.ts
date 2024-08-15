import { Children } from '@/_types'
import { ButtonHTMLAttributes } from 'react'

export type ButtonModal = {
    activeModal?: string
    query?: string
} & Children &
    ButtonHTMLAttributes<HTMLButtonElement>
