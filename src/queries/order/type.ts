import { FieldsValueProduct, Galleries } from '@/components/product/type'
import { OrderTabEnum } from './useOrderCount'

export type Pagination = {
    total?: number
    currentPage?: number
}

export type PaymentStatusObject = {
    value: string
    name: string
    variant: string
}

export type OrderStatusObject = {
    value: number
    name: string
    variant: string
}

export type Currency = {
    id: string
    name: string
    symbol: string
}

export type FixedPrice = {
    value: string | number
    currency: Currency
}

export type FormattedPrice = {
    fixed: FixedPrice
}

export type OrderItems = {
    id?: string
    qty?: number
    status?: 0 | 1
    productInstance?: {
        id?: string
        title?: string
        name?: string
        code?: string
        slug?: string
        uniqueSlug?: string
        price?: number
        gallery?: Galleries[]
        formattedPrice: FormattedPrice
        fieldsValue?: FieldsValueProduct[]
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
        code?: string
        name?: string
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
    link?: string
}

export type AddressOrder = {
    additionalForAddress?: string
    id: string
    city: {
        id: string
        tz?: string
        name: string
        stateId?: string
        zipCode?: number
        isActive: boolean
        createdAt: string
        deletedAt?: string
    }
    name: string
    type: string
    label?: string
    phone: string
    state: {
        id: string
        name: string
        isActive: boolean
        location?: {}
        countryId: string
        createdAt: string
        deletedAt?: string
    }
    cityId?: string
    userId?: string
    country: {
        id: string
        name: string
        isActive: boolean
        createdAt: string
        deletedAt?: string
        phoneCode?: string
    }
    stateId?: string
    isActive: boolean
    location: {
        latitude: number
        longitude: number
    }
    countryId?: string
    createdAt: string
    deletedAt?: string
    postalCode: string
    postalAddress: string
    isRecipientMyself?: boolean
    deliveryDescription?: string
    isDefault?: boolean
}

type Invoice = {
    id: string
    createdAt?: string
    updatedAt?: string
    deletedAt?: null
    total: FormattedPrice
    subTotal: FormattedPrice
    discount: FormattedPrice
    vatPercent: FormattedPrice
    vat: FormattedPrice
    shipmentAndHandling: FormattedPrice
    cartId?: string
    currency: Currency
}

type Cart = {
    id: string
    countryId?: string | null
    scheduleDate: string
    invoice: Invoice
    address?: AddressOrder
    shipmentMethod?: {
        id?: string
        title: string
        description?: string
        duration?: {
            days: number
            hours: number
        }
        cost?: number
    }
}

export enum OrderStatusTypeEnum {
    PENDING = 1,
    PROCESSING = 2,
    CANCELLED = 3,
    REJECTED = 4,
    SHIPPED = 5,
    DELIVERED = 6,
    RETURNED = 7,
    DELIVERED_TO_WAREHOUSE = 9,
    DISPATCHED = 8,
    ON_HOLD = 10,
    REPACKED = 11,
}

type OrderStatus = {
    type: OrderStatusTypeEnum
    title: string
}

type PaymentMethod = {
    id: string
    name: string
    description: string
    handlerName: string
    targetBankInformation?: {
        name: string
        bankName: string
        accountNumber: string
    }
}

export type RefundDeductionItem = {
    type?: string
    value?: number
    amount?: number
}

export type CustomDeduction = {
    name: string
    amount: number
}

export type RefundDeductions = {
    restockingFee?: RefundDeductionItem
    shippingAndHandling?: RefundDeductionItem
    customDeductions?: CustomDeduction[]
}

/** Legacy: plain number; new API: nested fixed value like invoice totals */
export type RefundMoneyField =
    | number
    | string
    | {
          min?: unknown
          max?: unknown
          fixed?: {
              value?: number | string
              currency?: Currency
          }
      }

export type Refunds = {
    id: string
    createdAt: string
    updatedAt?: string
    deletedAt?: string | null
    orderId: string
    type: 'full' | 'partial'
    method: string
    amount: RefundMoneyField
    deductions?: RefundDeductions
    transactionCode?: string | null
    transactionDate?: string | null
    bankName?: string | null
    status: string
    processedBy?: string | null
    notes?: string | null
    orderPaidAmount: RefundMoneyField
    issuedRefund: RefundMoneyField
    paidRefund: RefundMoneyField
    refundedOrderItemIds?: string[] | null
    customerBankAccountId?: string | null
    refundCatalogPaymentMethodId?: string | null
    currency?: {
        name: string
        symbol: string
    }
}

type User = {
    firstName: string
    lastName: string
    phone: string
    email: string | null
}

type PaymentDue = {
    remaining?: {
        confirmed?: FormattedPrice
        pending?: FormattedPrice
        paymentDue?: FormattedPrice
    }
}

type StepperStep = {
    label: string
    isComplete: boolean
}

type Stepper = {
    steps: StepperStep[]
    currentStep: number
}

type Store = {
    id?: string
    name?: string
    code?: string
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

export enum PaymentStatusEnum {
    PENDING = 'PAYMENT_PENDING',
    NOT_PAID = 'NOT_PAID',
    PAID = 'PAID',
    FAILED = 'FAILED',
    REFUNDED = 'REFUNDED',
    REJECTED = 'REJECTED',
    PENDING_VERIFICATION = 'PENDING_VERIFICATION',
    PARTIAL_PAYMENT_PENDING = 'PARTIAL_PAYMENT_PENDING',
}

export type ResultOrder = {
    id: string
    createdAt: string
    shippedAt: string | null
    deliveredAt: string | null
    orderCode: string
    paymentStatus: PaymentStatusEnum

    paymentDetails: {
        online?: OnlinePaymentDetails
    }
    instanceStatusType: number
    paymentType: string

    status: OrderStatus
    cart?: Cart
    paymentMethod: PaymentMethod
    user: User
    items: OrderItems[]
    orderTab: OrderTabEnum
    source?: AddressOrder
    destination?: AddressOrder
    paymentDue?: PaymentDue
    store?: Store | null
    statuses?: {
        paymentStatusObject?: PaymentStatusObject
        orderStatusObject?: OrderStatusObject
    }
    stepper?: Stepper
    refunds?: Refunds
    canChangePaymentMethod?: boolean
    canChooseRefundPaymentMethod?: boolean
}

export type Orders = {
    success?: boolean
    result?: ResultOrder[]
    pagination?: Pagination
    loading?: boolean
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
    orderCode: string
    orderTab: OrderTabEnum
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
    items: OrderItems[]
}
