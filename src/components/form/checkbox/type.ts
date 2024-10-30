import { Dispatch, SetStateAction } from 'react'

export type Checkbox = {
    label?: string
    name?: string
    checked: boolean
    setChecked: Dispatch<SetStateAction<boolean>>
}
