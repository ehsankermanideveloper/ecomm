import { useMutation } from '@tanstack/react-query'
import addReceiptFetch from './addReceiptFetch'

export default function useAddReceipt() {
    return useMutation({
        mutationKey: ['add-bank-receipt'],
        mutationFn: addReceiptFetch,
    })
}
