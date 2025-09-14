import { useQuery } from '@tanstack/react-query'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { FormattedPrice, Response } from '../types'

export enum BankTransferENUM {
    'REJECT' = -1,
    'PENDING' = 0,
    'CONFIRM' = 1,
    'RETURN' = 2,
}

export type BankTransferResultType = {
    orderId?: string
    status?: BankTransferENUM
    transactionCode?: string
    isEditable?: true
    transactionDate?: string
    bankName?: string
    price?: number
    formattedPrice?: FormattedPrice
    id?: string
    createdAt?: string
    updatedAt?: string
    documents?: {
        id: string
        fileId: string
        description: string
        file: {
            link: string
        }
    }[]
    recordPayment?: {
        id: string
        createdAt: string
        updatedAt: string
        deletedAt: string
        orderId: string
        bankTransferId: string
        referenceIdentification: string
        amount: string
        userId: string
        receiptDate: string
    }
}

export default function useBankTransfer(orderCode: string) {
    return useQuery({
        queryKey: ['bank-transfer', { orderCode }],
        queryFn: async (): Promise<Response<BankTransferResultType[]>> =>
            await fetchWithAuth(`/v1/payment/bank-transfers/${orderCode}`).then(
                (r) => r.json()
            ),
        enabled: !!orderCode,
    })
}
