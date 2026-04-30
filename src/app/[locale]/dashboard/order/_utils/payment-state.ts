import {
    OrderStatusTypeEnum,
    PaymentStatusEnum,
    ResultOrder,
} from '@/queries/order/type'

type OrderPaymentLike = Partial<
    Pick<ResultOrder, 'paymentType' | 'paymentStatus' | 'paymentMethod'>
> | null

const normalizeUpper = (value?: string | null) => String(value || '').toUpperCase()

export function isStripePayment(order?: OrderPaymentLike): boolean {
    if (!order) return false
    const handler = normalizeUpper(order.paymentMethod?.handlerName)
    const type = normalizeUpper(order.paymentType)
    return handler.includes('STRIPE') || type.includes('STRIPE')
}

export function canRetryStripePayment(
    order?: OrderPaymentLike,
    options?: { requireActiveOrder?: boolean; isActiveOrder?: boolean }
): boolean {
    if (!order || !isStripePayment(order)) return false
    if (
        options?.requireActiveOrder &&
        options?.isActiveOrder === false
    ) {
        return false
    }

    return (
        order.paymentStatus !== PaymentStatusEnum.PAID &&
        order.paymentStatus !== PaymentStatusEnum.PENDING_VERIFICATION
    )
}

export function shouldRequireRefundMethod(paymentStatus?: string): boolean {
    return ![
        PaymentStatusEnum.FAILED,
        PaymentStatusEnum.NOT_PAID,
        PaymentStatusEnum.PENDING,
        PaymentStatusEnum.REJECTED,
    ].includes(paymentStatus as PaymentStatusEnum)
}

export function isBankReceiptPendingVerification(
    order?: Partial<ResultOrder> | null
): boolean {
    if (!order) return false
    return order.paymentStatus === PaymentStatusEnum.PENDING_VERIFICATION
}

export function isSellerConfirmedOrder(
    order?: Partial<ResultOrder> | null
): boolean {
    if (!order) return false

    const resolvedOrderStatusType =
        order.status?.type ??
        order.statuses?.orderStatusObject?.value ??
        order.instanceStatusType

    return resolvedOrderStatusType === OrderStatusTypeEnum.PROCESSING
}

export function isCancelActionDisabled(
    order?: Partial<ResultOrder> | null
): boolean {
    return (
        isBankReceiptPendingVerification(order) || isSellerConfirmedOrder(order)
    )
}

export function shouldShowCancelAction(
    order?: Partial<ResultOrder> | null
): boolean {
    if (!order) return false

    const resolvedOrderStatusType =
        order.status?.type ??
        order.statuses?.orderStatusObject?.value ??
        order.instanceStatusType

    const isTerminalStatus = [
        OrderStatusTypeEnum.CANCELLED,
        OrderStatusTypeEnum.REJECTED,
        OrderStatusTypeEnum.DELIVERED,
        OrderStatusTypeEnum.RETURNED,
    ].includes(resolvedOrderStatusType as OrderStatusTypeEnum)

    const orderTabUpper = String(order.orderTab || '').toUpperCase()
    const isPendingFamilyTab =
        orderTabUpper === 'PENDING' || orderTabUpper === 'PAYMENT_PENDING'

    return !isTerminalStatus && isPendingFamilyTab
}

export function isPaymentPendingTab(order?: Partial<ResultOrder> | null): boolean {
    if (!order) return false
    return String(order.orderTab || '').toUpperCase() === 'PAYMENT_PENDING'
}

export function isBankTransferPayment(order?: OrderPaymentLike): boolean {
    if (!order) return false
    const handler = normalizeUpper(order.paymentMethod?.handlerName)
    const type = normalizeUpper(order.paymentType)
    return handler.includes('BANK_TRANSFER') || type.includes('BANK_TRANSFER')
}
