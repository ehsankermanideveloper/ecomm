import api from '@/lib/api'
import { useQuery } from '@tanstack/react-query'

export default function useGetProduct(id: string, slug: string) {
    const { isLoading, error, data } = useQuery({
        queryKey: ['get product by id', id],
        queryFn: async () => {
            return await api(`/market/product/${id}/${slug}`)
        },
    })

    if (isLoading) return 'Loading...'

    if (error) return 'An error has occurred: ' + error.message

    return data
}
