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
    formattedPrice:FormattedPrice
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
    documents,
    price,
}: Props): Promise<Response<AddReceiptResultType>> {
    return await fetchWithAuth(`/payment/bank-transfers/${orderCode}`, {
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
        }),
    }).then((r) => r.json())
}
