import { Dispatch, SetStateAction } from 'react'

export type Rating = {
    range?: number
    setCount: Dispatch<SetStateAction<number | undefined>>
    count: number
    size?: string
}
