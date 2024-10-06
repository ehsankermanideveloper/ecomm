import { useQuery } from '@tanstack/react-query'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'

export default function useMegaCategories() {
    return useQuery({
        queryKey: ['megaCategories'],
        queryFn: async () => {
            return await fetchWithAuth('/categories/tree').then((r) => r.json())
        },
    })
}
