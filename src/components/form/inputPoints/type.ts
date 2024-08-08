import { Dispatch, SetStateAction } from 'react'

export type InputPoints = {
    label: string
    data?: Dispatch<SetStateAction<string[]>>
}
