import { useQuery } from '@tanstack/react-query'
import searchGlobal from './searchGlobal'

type Props = {
    q?: string
    size?: number
    offset?: number
}
export default function useSearchGlobal({ q, offset, size }: Props) {
    return useQuery({
        queryKey: ['search-global', { q, offset, size }],
        queryFn: async () => await searchGlobal({ q, offset, size }),
        enabled: !!(q && q.length > 3),
    })
}
