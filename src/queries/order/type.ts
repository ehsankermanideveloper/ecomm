import { FormattedPrice } from "../types"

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
        formattedPrice:FormattedPrice
        fieldsValue?: {
            id?: string
            fieldId?: string
            optionId?: string
            value?: string
            type?: 'select' | 'color'
            option?: {
                name: string
            }
            field?: {
                name?: string
                fieldName?: string
                affectPrice?: true
            }
        }[]
        reviews: {
            id: string
            createdAt: string
            updatedAt: string
            deletedAt: string
            title: string
            content: string
            rating: string
            positivePoints: string[]
            negativePoints: string[]
            tags: []
            status: 1
            isVerifiedPurchase: false
            isAnonymous: false
            storeId: string
            userId: string
            productInstanceId: string
            productId: string
        }[]
    }
    product?: {
        id?: string
        modelName?: string
        galleries?: {
            id?: string
            file?: {
                mimeType?: 'image/jpeg'
                link?: string
            }
        }[]
    }
    store?: {
        name?: string
        code?: string
    }
}

export type AddressOrder = {
    id: string
    city: {
        id: string
        tz: string
        name: string
        stateId: string
        isActive: boolean
        createdAt: string
        deletedAt: string
    }
    name: string
    type: string
    phone: string
    state: {
        id: string
        name: string
        isActive: boolean
        location: {}
        countryId: string
        createdAt: string
        deletedAt: string
    }
    cityId: string
    userId: string
    country: {
        id: string
        name: string
        isActive: boolean
        createdAt: string
        deletedAt: string
        phoneCode: string
    }
    stateId: string
    isActive: boolean
    location: {
        latitude: number
        longitude: number
    }
    countryId: string
    createdAt: string
    deletedAt: string
    postalCode: string
    postalAddress: string
}

export type ResultOrder = {
    id?: string
    createdAt?: string
    sentAt?: null
    deliveredAt?: null
    trackingCode?: null
    orderCode?: string
    shippedAt?: string
    instanceStatusType?: number
    status?: {
        type?: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8
        title?: string
        createAt?: string
    }
    cart?: {
        id?: string
        scheduleDate?: string
        invoice?: {
            id: string
            createdAt: string
            updatedAt: string
            deletedAt: null
            total: FormattedPrice
            subTotal: FormattedPrice
            discount: FormattedPrice
            varPercent: FormattedPrice
            vat: FormattedPrice
            shipmentAndHandling: FormattedPrice
            cartId: string
        }
        address?: AddressOrder
        shipmentMethod?: {
            id: string
            title: string
            description: string
            duration: {
                days: number
                hours: number
            }
            cost: number
        }
    }
    items?: OrderItems[]
    paymentMethod?: {
        id: string
        name: string
        description: string
        handlerName: 'BANK_TRANSFER'
    }
    user?: {
        firstName: string
        lastName: string
        phone: string
        email: string
    }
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
    RETURNED = 9,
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
            formattedPrice:FormattedPrice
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
