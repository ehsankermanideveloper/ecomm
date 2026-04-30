import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'

export type RefundDetailsMoney = {
    fixed?: {
        value?: number | string
        currency?: { symbol: string; name: string }
    }
}

export type RefundDetailsCustomerBankAccount = {
    accountName?: string
    accountNumber?: string
    bank?: { name?: string; id?: string }
}

export type RefundDetailsPaymentMethodInfo = {
    title?: string
    description?: string
}

export type RefundDetailsBankInstructions = {
    accountName?: string
    bankName?: string
    accountNumber?: string
    iban?: string
    swiftCode?: string
}

export type RefundDetailsReceiptFile = {
    file?: { link?: string }
    link?: string
}

export type OrderRefundDetailsResult = {
    orderCode?: string
    type?: string
    status?: string
    method?: string
    transactionCode?: string | null
    transactionDate?: string | null
    createdAt?: string
    notes?: string
    amount?: RefundDetailsMoney | number | string
    initialRefundAmount?: RefundDetailsMoney | number | string
    refundDue?: RefundDetailsMoney | number | string
    customerBankAccount?: RefundDetailsCustomerBankAccount
    refundPaymentMethod?: RefundDetailsPaymentMethodInfo
    bankPaymentInstructions?: RefundDetailsBankInstructions
    receiptFiles?: RefundDetailsReceiptFile[]
    deductions?: Record<string, unknown>
}

export default async function getOrderRefundDetailsFetch(
    orderCode: string
): Promise<Response<OrderRefundDetailsResult>> {
    return await fetchWithAuth(`/v1/orders/${orderCode}/refund-details`, {
        method: 'GET',
    }).then((r) => r.json())
}
