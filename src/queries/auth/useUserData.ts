'use client'
import { getUser, selectAuth } from '@/redux/auth/authSlice'
import { useAppDispatch } from '@/redux/store'
import { useQuery } from '@tanstack/react-query'
import { useEffect } from 'react'
import { useSelector } from 'react-redux'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { NotificationsType } from '../notifications/useNotifications'
import { Response } from '../types'

export type UserDataType = {
    user: {
        firstName: string
        lastName: string
        birthDate: string
        phone: string
        email: string
        status: number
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

    return { user: data?.user, status: data?.status, userData, refetch }
}
