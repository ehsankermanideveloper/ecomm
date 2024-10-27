import { useQuery } from '@tanstack/react-query'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'
import { NotificationsType } from '../notifications/useNotifications'
import { useSelector } from 'react-redux'
import { getUser, selectAuth } from '@/redux/auth/authSlice'
import { useEffect } from 'react'
import { useAppDispatch } from '@/redux/store'
import { Refresh } from 'iconsax-react'

type UserDataType = {
    user: {
        firstName: string
        lastName: string
        birthDate: string
        phone: string
        email: string
        status: 2
        avatarUrl: string
    }
    dateTime: string
    isLoggedIn: boolean
    notification: {
        count: number
        list: NotificationsType[]
    }
}

export default function useUserData() {
    const data = useSelector(selectAuth)
    const dispatch = useAppDispatch()

    useEffect(() => {
        dispatch(getUser())
    }, [])

    const refetch = () => {
        dispatch(getUser())
    }

    const userData = useQuery({
        queryKey: ['userData'],
        queryFn: async (): Promise<Response<UserDataType>> =>
            await fetchWithAuth('/user/init?lang=en').then((r) => r.json()),
    })

    return { user: data?.user, userData, refetch }
}
