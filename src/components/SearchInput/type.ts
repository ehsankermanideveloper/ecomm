export type SearchAutocomplete = {
    success: boolean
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
