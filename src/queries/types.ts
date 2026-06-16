export type Response<T> = {
    success: true | false
    result?: T
    pagination?: {
        total: number
        currentPage: number
        pageSize?: number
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
    value: number | string
    currency: {
        name: string
        symbol: string
    }
}

export type FormattedPrice = {
    fixed?: Price | null
    min?: Price | null
    max?: Price | null
    afterDiscount?: Price
    discount?: {
        amount: string
        id: string
        precent: number
        maxUsagePerUser: number
    }
}

export type PhoneNumber = {
    phonePrefix: string
    phoneNumber: string
}
