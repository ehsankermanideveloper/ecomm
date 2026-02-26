import React from 'react'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { FormattedPrice, Response } from '../types'

export type AddReceiptResultType = null

type Props = {
    orderCode: string
    transactionCode: string
    transactionDate: string
    bankName: string
    price: number
    description?: string
    documents: [
        {
            fileId: string
            description: string
        },
    ]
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
    return await fetchWithAuth(`/v1/payment/bank-transfers/${orderCode}`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            transactionCode,
            transactionDate,
            bankName,
            price,
            documents,
            description,
        }),
    }).then((r) => r.json())
}
