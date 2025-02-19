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

export type SuggestionsProps = {
    setSelectRecentSearch: (value: string) => void
    setSelectTrendingSearch: (value: string) => void
    searchKey: string
    setOpenSuggestions: (value: boolean) => void
    handelRedirectToUrl?: (url: string) => void
}
