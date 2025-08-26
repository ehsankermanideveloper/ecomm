import { useMutation } from '@tanstack/react-query'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'

const useBankTransferReject = (bankTransferId: string) => {
    return useMutation({
        mutationFn: async (): Promise<Response<null>> =>
            await fetchWithAuth(
                `/v1/payment/bank-transfers/reject/${bankTransferId}`
            ).then((r) => r.json()),
    })
}
export default useBankTransferReject
