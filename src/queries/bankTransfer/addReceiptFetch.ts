import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'

export type AddReceiptResultType = null

type Props = {
    orderCode: string
    transactionCode: string
    transactionDate: string // ISO 8601 format: YYYY-MM-DDTHH:mm:ss.sssZ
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
