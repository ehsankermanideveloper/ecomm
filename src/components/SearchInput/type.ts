<<<<<<< HEAD
import { Dispatch, ForwardedRef, Ref, SetStateAction } from 'react'

export type Search = {
    success: true
=======
export type SearchAutocomplete = {
    success: boolean
>>>>>>> 3b202c51fe2f2accf3778b1e6f79969062a38970
    result: {
        histories: {
            keyword: string
        }[]
        autoComplete: {
            keyword: string
        }[]
        categories: []
<<<<<<< HEAD
        trends: { keyword: string }[]
    }
}

export type SuggestionsProps = {
    setSelectRecentSearch: (value: string) => void
    setSelectTrendingSearch: (value: string) => void
    searchKey: string
    setOpenSuggestions: Dispatch<SetStateAction<boolean>>
}
=======
    }
}
>>>>>>> 3b202c51fe2f2accf3778b1e6f79969062a38970
