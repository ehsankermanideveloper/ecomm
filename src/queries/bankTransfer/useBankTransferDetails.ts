import { useQuery } from '@tanstack/react-query'
import getBankTransferDetailsFetch from './getBankTransferDetailsFetch'

export default function useBankTransferDetails(orderCode: string | undefined) {
    return useQuery({
        queryKey: ['bank-transfer-details', orderCode],
        queryFn: () => getBankTransferDetailsFetch(orderCode!),
        enabled: !!orderCode,
    })
}
