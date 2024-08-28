import { InputHTMLAttributes, ReactNode } from 'react'

export type InputWithActionButton = {
    label?: string
    button?: ReactNode
    icon?: ReactNode
    error?: string
    className?: string
} & InputHTMLAttributes<HTMLInputElement>
