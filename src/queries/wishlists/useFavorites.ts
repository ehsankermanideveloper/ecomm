'use client'
import { useQuery } from '@tanstack/react-query'
import useUserData from '../user/useUserData'
import getFavorite from './getFavorite'

export default function useFavorites() {
    const { status } = useUserData()
    return useQuery({
        refetchOnMount: false,
        refetchOnWindowFocus: false,
        queryKey: ['favorites'],
        queryFn: () => getFavorite({ size: 1000, offset: 0 }),
        enabled: status === 'succeeded',
    })
}
