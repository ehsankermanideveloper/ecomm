import { InputHTMLAttributes, ReactNode } from 'react'

export type InputWithActionButton = {
    label?: string
    button?: ReactNode
    icon?: ReactNode
    className?: string
} & InputHTMLAttributes<HTMLInputElement>
