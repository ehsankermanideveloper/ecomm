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
    }
}

export type SuggestionsProps = {
    setSelectRecentSearch: (value: string) => void
    setSelectTrendingSearch: (value: string) => void
    search: Search
}
