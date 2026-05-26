import type { FormattedPrice } from '@/queries/order/type'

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
