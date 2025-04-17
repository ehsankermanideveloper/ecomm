'use client'
import { useQuery } from '@tanstack/react-query'
import useUserData from '../user/useUserData'
import getFavorite from './getFavorite'

export default function useFavorites() {
    const { user } = useUserData()
    return useQuery({
        queryKey: ['favorites'],
        queryFn: getFavorite,
        enabled: !!user?.user,
    })
}
