import { Dispatch, SetStateAction } from 'react'

export type ButtonLikeReview = {
    mode: 'like' | 'dislike'
    setter?: Dispatch<SetStateAction<number>>
}
