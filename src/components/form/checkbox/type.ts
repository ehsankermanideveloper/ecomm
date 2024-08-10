import { ChangeEvent } from 'react'

export type Checkbox = {
    label?: string
    className?: string
    name?: string
    onChange?: (e: ChangeEvent<HTMLInputElement>) => void
}
