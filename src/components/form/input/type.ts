import { InputHTMLAttributes, ReactNode } from 'react'

export type Input = {
    label: ReactNode
    error?: ReactNode
    required?: boolean
    className?: string
} & InputHTMLAttributes<HTMLInputElement>
