import { Dispatch, SetStateAction } from 'react'

export type Rating = {
    range?: number
    onChange: Dispatch<SetStateAction<number>>
    size?: string
}
