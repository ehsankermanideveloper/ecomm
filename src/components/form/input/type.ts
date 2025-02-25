import { InputHTMLAttributes, ReactNode } from 'react'

export type Input = {
    label: ReactNode
    required?: boolean
} & InputHTMLAttributes<HTMLInputElement>
