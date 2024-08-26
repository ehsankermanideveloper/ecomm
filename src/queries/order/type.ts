export type Pagination = {
    total?: number
    currentPage?: number
}

export type OrderItems = {
    id?: string
    qty?: number
    status?: 0 | 1
    productInstance?: {
        id?: string
        title?: string
        slug?: string
        uniqueSlug?: string
        price?: number
        fieldsValue?: {
            id?: string
            fieldId?: string
            optionId?: string
            value?: string
            type?: 'select' | 'color'
            field?: {
                name?: string
                fieldName?: string
                affectPrice?: true
            }
        }[]
    }
    product?: {
        id?: string
        modelName?: string
        galleries?: [
            {
                id?: string
                file?: {
                    mimeType?: 'image/jpeg'
                    link?: string
                }
            },
        ]
    }
    store?: {
        name?: string
        code?: string
    }
}
export type ResultOrder = {
    id?: string
    createdAt?: string
    sentAt?: null
    deliveryAt?: null
    trackingCode?: null
    transactionCode?: string
    instanceStatusType?: number
    status?: {
        type?: 1 | 2 | 3 | 4 | 5
        title?: string
    }
    cart?: {
        id?: string
        scheduleDate?: null
        invoice?: {
            totalPrice?: number
        }
    }
    items?: OrderItems[]
}

export type Orders = {
    success?: boolean
    result?: ResultOrder[]
    pagination?: Pagination
    loading?: boolean
}

export enum OrderStatusTypeEnum {
    PLACED = 1,
    PAYMENT_FAILED = 2,
    PROCESSING = 3,
    IN_PROGRESS = 4,
    CANCELLED = 5,
    REJECTED = 6,
    SHIPPED = 7,
    DELIVERED = 8,
    // RETURNED = "returned",
}

export type OrderCountResult = {
    count: string
    type: 1 | 2 | 3 | 4 | 5 | 7 | 8
}

export type OrderCount = {
    success: boolean
    result: OrderCountResult[]
}

export type ResultOrderDetails = {
    id: string
    createdAt: string
    shippedAt: null | string
    deliveredAt: null | string
    trackingCode: null | string
    transactionCode: string
    instanceStatusType: 4
    status: {
        type: 4
        title: string
    }
    cart: {
        id: string
        scheduleDate: null | string
        invoice: {
            totalPrice: number
        }
    }
    items: {
        id: string
        qty: number
        status: 1
        productInstance: {
            id: string
            title: string
            slug: string
            uniqueSlug: string
            price: number
            fieldsValue: {
                id: string
                fieldId: string
                optionId: string
                value: string
                type: 'select'
                field: {
                    name: string
                    fieldName: string
                    affectPrice: true
                }
            }[]
        }
        product: {
            id: string
            modelName: string
            galleries: {
                id: string
                file: {
                    mimeType: 'image/jpeg'
                    link: string
                }
            }[]
        }
        store: {
            name: string
            code: string
        }
    }[]
}
