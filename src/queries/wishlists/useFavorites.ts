import { useQuery } from '@tanstack/react-query'
import getFavorite from './getFavorite'

export default function useFavorites() {
    return useQuery({
        queryKey: ['get-favorite'],
        queryFn: getFavorite,
    })
}
