import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { FormattedPrice, Response } from '../types'

export type AddReceiptResultType = {
    canUploadReceipt: boolean
    bankTransfer: {
        id: string
        createdAt: string
        updatedAt: string
        status: number
        transactionCode: string
        isEditable: true
        transactionDate: string
        bankName: string
        price: number
        description: string
        rejectReason: string
        rejectReasonDescription: string
        recordPayment: string
        documents: [
            {
                id: string
                fileId: string
                description: string
                file: {
                    link: string
                }
            },
        ]
        currency: {
            symbol: string
            name: string
        }
        formattedPrice: FormattedPrice
    }
}

type Props = {
    orderCode: string
    transactionCode: string
    transactionDate: string
    bankName: string
    price: number
    description?: string
    documents?: Array<{
        fileId: string
        description: string
    }>
}

export default async function addReceiptFetch({
    orderCode,
    transactionCode,
    transactionDate,
    bankName,
    description,
    documents,
    price,
}: Props): Promise<Response<AddReceiptResultType>> {
    const body: Record<string, unknown> = {
        transactionCode,
        transactionDate,
        bankName,
        price,
        description,
    }

    // فقط اگر documents مقدار معتبر دارد، اضافه شود
    if (documents && documents.length > 0 && documents[0]?.fileId) {
        body.documents = documents
    }

    return await fetchWithAuth(`/v1/payment/bank-transfers/${orderCode}`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
    }).then((r) => r.json())
}
