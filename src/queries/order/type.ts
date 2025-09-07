import { FormattedPrice } from '../types'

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
        formattedPrice: FormattedPrice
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
    additionalForAddress?: string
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

type Invoice = {
    id: string
    createdAt: string
    updatedAt: string
    deletedAt: null
    total: FormattedPrice
    subTotal: FormattedPrice
    discount: FormattedPrice
    vatPercent: FormattedPrice
    vat: FormattedPrice
    shipmentAndHandling: FormattedPrice
    cartId: string
}

type Cart = {
    id: string
    scheduleDate: string
    invoice: Invoice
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

type OrderStatus = {
    type: 1 | 2 | 3 | 4 | 5 | 6
    title: string
    createAt: string
}

type PaymentMethod = {
    id: string
    name: string
    description: string
    handlerName: string
}

type User = {
    firstName: string
    lastName: string
    phone: string
    email: string | null
}

type OnlinePaymentDetails = {
    card: {
        amount_authorized: number
        authorization_code: string | null
        brand: string
        checks: {
            address_line1_check: string | null
            address_postal_code_check: string | null
            cvc_check: string
        }
        country: string
        exp_month: number
        exp_year: number
        extended_authorization: {
            status: string
        }
        fingerprint: string
        funding: string
        incremental_authorization: {
            status: string
        }
        installments: string | null
        last4: string | null
        mandate: string
        multicapture: {
            status: string
        }
        network: string
        network_token: {
            used: boolean
        }
        network_transaction_id: string
        overcapture: {
            maximum_amount_capturable: number
            status: string
        }
        regulated_status: string
        three_d_secure: string | null
        wallet: string | null
    }
    type: string
}

export type ResultOrder = {
    sentAt?: null
    trackingCode?: null
    id: string
    createdAt: string
    shippedAt: string | null
    deliveredAt: string | null
    orderCode: string
    paymentStatus: string

    paymentDetails: {
        online?: OnlinePaymentDetails
    }
    instanceStatusType: number
    status: OrderStatus
    cart?: Cart
    paymentMethod: PaymentMethod
    user: User
    items: OrderItems[]
}

export type Orders = {
    success?: boolean
    result?: ResultOrder[]
    pagination?: Pagination
    loading?: boolean
}

export enum OrderStatusTypeEnum {
    PENDING = 1,
    PROCESSING = 2,
    CANCELLED = 3,
    REJECTED = 4,
    SHIPPED = 5,
    DELIVERED = 6,
    RETURNED = 7,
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
            formattedPrice: FormattedPrice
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
