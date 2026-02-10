import { keepPreviousData, useQuery } from '@tanstack/react-query'
import searchAutocomplete from './searchAutocomplete'

type Props = { q?: string }

export default function useSearchAutocomplete({ q }: Props = {}) {
    return useQuery({
        queryKey: ['search-autocomplete', { q }],
        queryFn: async () => await searchAutocomplete({ q }),
        enabled: !!(q && q.trim().length >= 3),
        placeholderData: keepPreviousData,
        staleTime: 0,
    })
}
