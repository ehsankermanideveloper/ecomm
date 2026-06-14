'use client'
import { clearAuth, selectAuth, setUser } from '@/redux/auth/authSlice'
import { useAppDispatch } from '@/redux/store'
import { clearSession, getSession, setSession } from '@/utils/session'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useEffect } from 'react'

import { useSelector } from 'react-redux'
import { toast } from 'react-toastify'
import { logoutUser } from '../auth/logout'
import { refreshTokenApi } from '../auth/refreshToken'
import { clearCartIdFromCookies } from '../cart/cartId'

import {
    changeLanguageAPI,
    getUserDataInit,
    updateUserDataAPI,
} from './getUserData'
import { useCartActions } from '../cart/useCart'
import { useRouter } from 'next/navigation'

export const refetchToken = async (): Promise<string | boolean> => {
    try {
        const response = await refreshTokenApi()

        if (response?.result?.accessToken) {
            const token = response.result
            setSession(token)
            return token.accessToken
        }

        return false
    } catch (error) {
        console.error('Token refresh failed:', error)
        return false
    }
}

export default function useUserData() {
    const { push } = useRouter()
    const data = useSelector(selectAuth)
    const queryClient = useQueryClient()
    const { getData: getCartData } = useCartActions()
    const dispatch = useAppDispatch()


    const userData = useQuery({
        queryKey: ['userData'],
        queryFn: getUserDataInit,
        // refetchInterval: false,
        // refetchOnMount: false,
        // refetchOnWindowFocus: false,
    })

    useEffect(() => {
        if (userData?.data?.result) {
            dispatch(setUser(userData?.data?.result))
        }
    }, [userData?.data?.result])

    const refetch = () => {
        userData.refetch()
    }
    const logout = async () => {
        queryClient.removeQueries({
            queryKey: ['favorites'],
        })
        dispatch(clearAuth())
        const { refreshToken } = await getSession()
        if (!refreshToken) return
        await logoutUser({ refreshToken })
        await clearSession()
        queryClient.removeQueries({
            queryKey: ['userData'],
        })

        getCartData()

        if (refreshToken) await clearCartIdFromCookies()
        push('/')
    }

    const { mutateAsync: updateUserData, isPending: updateUserPending } =
        useMutation({
            mutationFn: updateUserDataAPI,
            onSuccess: (data) => {
                if (data?.success) {
                    refetch()
                    toast.success(data?.snackbar?.message)
                } else toast.error(data?.snackbar?.message)
            },
            onError: (error) => {
                toast.error('Something went wrong!')
            },
        })
    const changeLanguage = useMutation({
        mutationFn: changeLanguageAPI,
    })

    return {
        changeLanguage,
        user: data?.user,
        status: data?.status,
        userData: data?.user?.user,
        isUserReady: userData.isFetched,
        refetch,
        updateUserData,
        updateUserPending,
        refetchToken,
        logoutUser: logout,
        accessToken: data?.accessToken,
    }
}
