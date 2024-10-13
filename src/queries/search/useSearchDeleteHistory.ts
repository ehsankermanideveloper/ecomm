import { useMutation } from '@tanstack/react-query'
import searchDeleteHistory from './searchDeleteHistory'

export default function useSearchDeleteHistory() {
    return useMutation({
        mutationKey: ['search-delete-history'],
        mutationFn: searchDeleteHistory,
    })
}
