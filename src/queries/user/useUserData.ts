import {
    getUser,
    selectAuth,
    refreshToken,
    logout,
} from '@/redux/auth/authSlice'
import { useAppDispatch } from '@/redux/store'
import { useMutation } from '@tanstack/react-query'
import { useSelector } from 'react-redux'
import { toast } from 'react-toastify'
import { changeLanguageAPI, updateUserDataAPI } from './getUserData'
import { useEffect } from 'react'
import useLoading from '@/hooks/useLoading'

export default function useUserData() {
    const { setLoading } = useLoading()
    const data = useSelector(selectAuth)
    const dispatch = useAppDispatch()

    const refetch = () => {
        dispatch(getUser())
    }
    const refetchToken = async () => {
        return await dispatch(refreshToken()).then((data) => data)
    }
    const logoutUser = async () => {
        await dispatch(logout())
    }
    useEffect(() => {
        if (data?.status == 'loading') setLoading(true)
        else setLoading(false)

        if (
            !data?.user &&
            data?.status !== 'loading' &&
            data?.status !== 'succeeded' &&
            data?.status !== 'failed'
        ) {
            dispatch(getUser())
        }
    }, [])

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
    const changeLanguage = useMutation({
        mutationFn: changeLanguageAPI,
        onSuccess: () => {
            refetch()
        },
    })

    return {
        changeLanguage,
        user: data?.user,
        status: data?.status,
        userData: data?.user?.user,
        refetch,
        updateUserData,
        refetchToken,
        logoutUser,
    }
}
