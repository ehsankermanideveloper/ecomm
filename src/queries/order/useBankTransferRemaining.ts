import { useQuery } from '@tanstack/react-query'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'

export type BankTransferRemainingResultType = {
    remaining: {
        confirmed: number
        pending: number
    }
}

export default function useBankTransferRemaining(orderCode: string) {
    return useQuery({
        queryKey: ['bank-transfer-remaining', { orderCode }],
        queryFn: async (): Promise<Response<BankTransferRemainingResultType>> =>
            await fetchWithAuth(
                `/payment/bank-transfers/remaining/${orderCode}`
            ).then((r) => r.json()),
    })
}
