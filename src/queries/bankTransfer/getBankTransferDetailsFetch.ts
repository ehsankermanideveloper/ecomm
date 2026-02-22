import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'

export type BankTransferDetailsResult = {
    id: string
    orderCode?: string
    transactionCode: string
    transactionDate: string
    bankName: string
    price: number
    description?: string
    documents?: Array<{
        id: string
        fileId: string
        description: string
        file: {
            link: string
        }
    }>
    createdAt?: string
    updatedAt?: string
    currency?: {
        symbol: string
        name: string
    }
    formattedPrice?: {
        fixed?: {
            value: number
            currency: {
                symbol: string
                name: string
            }
        }
    }
}

export default async function getBankTransferDetailsFetch(
    orderCode: string
): Promise<Response<BankTransferDetailsResult[]>> {
    return await fetchWithAuth(`/v1/payment/bank-transfers/${orderCode}`, {
        method: 'GET',
    }).then((r) => r.json())
}
