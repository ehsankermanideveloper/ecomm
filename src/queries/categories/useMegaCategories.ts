import api from '@/lib/api'
import { useQuery } from '@tanstack/react-query'

export default function useMegaCategories() {
    const { isLoading, error, data } = useQuery({
        queryKey: ['megaCategories'],
        queryFn: async () => {
            return await api('/categories/tree')
        },
    })

    if (isLoading) return 'Loading...'

    if (error) return 'An error has occurred: ' + error.message

    return data
}
