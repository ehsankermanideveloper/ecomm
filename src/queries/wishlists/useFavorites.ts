import { useQuery } from '@tanstack/react-query'
import getFavorite from './getFavorite'
import useUserData from '../user/useUserData'

export default function useFavorites() {
    const { user } = useUserData()
    return useQuery({
        queryKey: ['favorites'],
        queryFn: getFavorite,
        enabled: !!user?.user,
    })
}
