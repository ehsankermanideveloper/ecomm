export type SearchAutocompleteResultType = {
    histories: {
        keyword: string
    }[]
    autoComplete: {
        keyword: string
    }[]
    categories: []
    trends: { keyword: string }[]
}

export type SearchDeleteHistoryResultType = null

export type SearchGlobalResultType = null
