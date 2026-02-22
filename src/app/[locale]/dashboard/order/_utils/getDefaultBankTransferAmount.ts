import { ResultOrder } from '@/queries/order/type'

/**
 * محاسبه مقدار پیش‌فرض برای BankTransferReceiptModal
 *
 * ترتیب اولویت:
 * 1. پرداخت باقی‌مانده (paymentDue) - مقدار ایده‌آلی
 * 2. کل فاکتور (cart.invoice.total) - fallback
 *
 * @param order - داده‌های سفارش از API
 * @returns رشته‌ی مقدار یا undefined
 */
export function getDefaultBankTransferAmount(
    order: ResultOrder | undefined
): string | undefined {
    if (!order) return undefined

    // اولویت 1: پرداخت باقی‌مانده (بهترین گزینه)
    // این نشان می‌دهد مقدار دقیقی که کاربر باید پرداخت کند
    const remainingPaymentDue =
        order.paymentDue?.remaining?.paymentDue?.fixed?.value
    if (remainingPaymentDue) {
        return String(remainingPaymentDue)
    }

    // اولویت 2: کل مبلغ فاکتور
    // اگر paymentDue موجود نیست، کل مبلغ را استفاده کن
    const totalInvoice = order.cart?.invoice?.total?.fixed?.value
    if (totalInvoice) {
        return String(totalInvoice)
    }

    return undefined
}

/**
 * برای orders page dashboard
 * این helper دقیقا مقدار paymentDue را می‌گرداند
 */
export function getOrderPaymentDue(
    order: ResultOrder | undefined
): string | undefined {
    if (!order) return undefined
    const paymentDue = order.paymentDue?.remaining?.paymentDue?.fixed?.value
    return paymentDue ? String(paymentDue) : undefined
}

/**
 * برای orders page dashboard
 * این helper کل مبلغ فاکتور را می‌گرداند
 */
export function getOrderTotalAmount(
    order: ResultOrder | undefined
): string | undefined {
    if (!order) return undefined
    const total = order.cart?.invoice?.total?.fixed?.value
    return total ? String(total) : undefined
}
