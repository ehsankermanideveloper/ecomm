import { useQuery } from '@tanstack/react-query'
import searchGlobal from './searchGlobal'

type Props = {
    q?: string
    size?: string
    offset?: string
}
export default function useSearchGlobal({ q, offset, size }: Props) {
    return useQuery({
        queryKey: ['search-global', { q, offset, size }],
        queryFn: async () => await searchGlobal({ q, offset, size }),
    })
}
