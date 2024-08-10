import { TextareaHTMLAttributes } from 'react'

export type TextArea = {
    label: string
} & TextareaHTMLAttributes<HTMLTextAreaElement>
