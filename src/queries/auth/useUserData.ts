'use client'
import { getUser, selectAuth } from '@/redux/auth/authSlice'
import { useAppDispatch } from '@/redux/store'
import { useEffect } from 'react'
import { useSelector } from 'react-redux'

export default function useUserData() {
    const data = useSelector(selectAuth)
    const dispatch = useAppDispatch()

    const refetch = () => {
        dispatch(getUser())
    }

    useEffect(() => {
        if (!data?.user) {
            dispatch(getUser())
        }
    }, [dispatch, data?.user])

    console.log('hello', data)

    return { user: data?.user, status: data?.status, userData: null, refetch }
}
