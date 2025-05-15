import { Dispatch, ForwardedRef, Ref, SetStateAction } from 'react'

export type Search = {
    success: true
    result: {
        histories: {
            keyword: string
        }[]
        autoComplete: {
            keyword: string
        }[]
        categories: []
        trends: { keyword: string }[]
    }
}


