import { useQuery } from '@tanstack/react-query'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { FormattedPrice, Response } from '../types'

export type BankTransferRemainingResultType = {
    remaining: {
        paymentDue: FormattedPrice
        confirmed: FormattedPrice
        pending: FormattedPrice
    }
}

const useBankTransferRemaining = (orderCode: string) => {
    return useQuery({
        queryKey: ['bank-transfer-remaining', { orderCode }],
        queryFn: async (): Promise<Response<BankTransferRemainingResultType>> =>
            await fetchWithAuth(
                `/v1/payment/bank-transfers/remaining/${orderCode}`
            ).then((r) => r.json()),
        enabled: !!orderCode,
    })
}
export default useBankTransferRemaining
