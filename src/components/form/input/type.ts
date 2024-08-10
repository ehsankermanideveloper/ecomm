import { InputHTMLAttributes } from 'react'

export type Input = {
    label: string
} & InputHTMLAttributes<HTMLInputElement>
