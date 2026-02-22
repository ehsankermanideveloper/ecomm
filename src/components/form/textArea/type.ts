import { TextareaHTMLAttributes } from 'react'

export type TextArea = {
    required?: boolean,
    label: string
    error?: string
} & TextareaHTMLAttributes<HTMLTextAreaElement>
