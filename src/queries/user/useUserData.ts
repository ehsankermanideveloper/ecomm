'use client'
import { getUser, selectAuth } from '@/redux/auth/authSlice'
import { useAppDispatch } from '@/redux/store'
import { useMutation } from '@tanstack/react-query'
import { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { toast } from 'react-toastify'
import { updateUserDataAPI } from './getUserData'

export default function useUserData() {
    console.log('hello hook')
    const data = useSelector(selectAuth)
    const dispatch = useAppDispatch()

    const refetch = () => {
        // if (data.user === null) dispatch(getUser())
    }

    // useEffect(() => {
    //     if (!data?.user) {
    //         dispatch(getUser())
    //     }
    // }, [data?.user, dispatch])

    const { mutate: updateUserData } = useMutation({
        mutationFn: updateUserDataAPI,
        onSuccess: (data) => {
            if (data?.success) toast.success(data?.snackbar?.message)
            else toast.error(data?.snackbar?.message)
            refetch()
        },
        onError: (error) => {
            toast.error('Something went wrong!')
        },
    })

    return {
        user: data?.user,
        status: data?.status,
        userData: data?.user?.user,
        refetch,
        updateUserData,
    }
}
