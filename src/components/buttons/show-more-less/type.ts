import { Dispatch, SetStateAction } from 'react'

export type ButtonShowMoreLess = {
    setter: Dispatch<SetStateAction<number>>
    moreCount: number
    lessCount: number
}
