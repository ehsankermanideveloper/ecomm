import { useMutation, useQueryClient } from '@tanstack/react-query'
import addReceiptFetch from './addReceiptFetch'

export default function useAddReceipt() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationKey: ['add-bank-receipt'],
        mutationFn: addReceiptFetch,
        onSuccess: () => {
            // Refetch orders list after successful submission
            // Using refetchQueries instead of invalidateQueries to ensure immediate refetch
            queryClient.refetchQueries({ queryKey: ['Orders'] })
            queryClient.refetchQueries({ queryKey: ['orders-Status'] })
        },
    })
}
