import { Dispatch, SetStateAction } from 'react'

export type Rating = {
    range?: number
    setCount: Dispatch<SetStateAction<number>>
    count: number
    size?: string
    error?: string
    className?: string
}
