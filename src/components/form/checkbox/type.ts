import { ChangeEvent, Dispatch, SetStateAction } from 'react'

export type Checkbox = {
    label?: string
    className?: string
    name?: string
    onChange?: (e: ChangeEvent<HTMLInputElement>) => void
    checked: boolean
    setChecked: Dispatch<SetStateAction<boolean>>
}
