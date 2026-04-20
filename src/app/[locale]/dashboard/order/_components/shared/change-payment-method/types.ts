import type { FormattedPrice } from '@/queries/order/type'

/**
 * Payment handler names from API (e.g. STRIPE, ON_DELIVERY, BANK_TRANSFER).
 * Labels come from API /v1/orders/available-payment-methods/{orderCode} with translations.
 */
export enum PaymentTypeEnum {
    CASH_ON_DELIVERY = 'CASH_ON_DELIVERY',
    ON_DELIVERY = 'ON_DELIVERY',
    BANK_TRANSFER = 'BANK_TRANSFER',
    STRIPE = 'STRIPE',
}

export type ChangePaymentMethodModalProps = {
    orderCode: string
    orderDate: string
    /** Display name for current method (e.g. "حواله بانکی") */
    currentPaymentMethodName: string
    /** API value (e.g. "BANK_TRANSFER") – used to exclude current method from select */
    currentPaymentType?: string
    totalPrice?: FormattedPrice
    remainingAmountPrice?: FormattedPrice
    open?: boolean
    onClose?: () => void
    onOpenChange?: (open: boolean) => void
    /** handlerName from API (e.g. STRIPE, ON_DELIVERY, BANK_TRANSFER) */
    onSubmit?: (newPaymentHandlerName: string) => void | Promise<void>
}
