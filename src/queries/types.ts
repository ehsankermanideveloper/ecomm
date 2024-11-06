export type Response<T> = {
    success: true | false
    result?: T
    pagination?: {
        total: number
        currentPage: number
    }
    error?: {
        code: number
        httpCode: number
        message: string
    }
    snackbar?: {
        type: 'error' | 'success' | 'info' | 'warning'
        message: string
    }
}

export type Price = {
    value: number
    currency: {
        name: string
        symbol: string
    }
}
