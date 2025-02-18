export type SearchAutocompleteResultType = {
    histories: {
        keyword: string
    }[]
    autoComplete: {
        keyword: string
    }[]
    categories: {
        keyword: string
        category: {
            name: string
            url: string
        }
    }[]
    trends: { keyword: string }[]
}

export type SearchDeleteHistoryResultType = null

export type SearchGlobalResultType = null
