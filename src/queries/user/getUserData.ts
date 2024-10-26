'use client'
import { useMutation, useQuery } from '@tanstack/react-query'
import { useEffect, useState } from 'react'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { toast } from 'react-toastify'
import { Response } from '../types'

type Props = {
    accessToken: string
}

export type InitUserResult = {
    user: {
        firstName: string
        lastName: string
        birthDate: string
        phone: string
        email: string
        status: 1
        avatarUrl: string
    }
    dateTime: string
    isLoggedIn: true
    notification: {
        count: number
        list: {
            id: string
            createdAt: string
            title: string
            content: string
            subject: string
            type: string
            status: string
            priority: string
            createdBy: string
        }[]
    }
    order: {
        count: number
    }
    review: {
        count: number
    }
}

export const getUserDataInit = async (): Promise<Response<InitUserResult>> => {
    const res = await fetchWithAuth(`/user/init?lang=en`, {
        headers: {
            'Content-Type': 'application/json',
        },
    }).then((r) => r.json())

    return res
}
export enum VerifyStatus {
    REJECTED = 1,
    PENDING = 2,
    VERIFIED = 3,
}

export type LargeUserDataResult = {
    success: boolean
    result: {
        firstName: string | null
        lastName: string | null
        birthDate: string | null
        phone: string | null
        email: string | null
        verifiedEmail: VerifyStatus
        idNumber: string | null
        verifiedIdNumber: VerifyStatus
        verifiedPhone: VerifyStatus
        status: number
        avatarUrl: string | null
    }
}
const getUserDataAPI = async (): Promise<LargeUserDataResult> => {
    const response = await fetchWithAuth(`/user/profile?type=LARGE`, {
        method: 'GET',
    })
    return await response.json()
}

export type UpdateUserDataProps = {
    firstName?: string
    lastName?: string
    avatarUrl?: string
    birthDate?: string
    idNumber?: string
}
export type UpdateUserDataResultProps = {
    success: boolean
    snackbar: {
        type: string
        message: {}
    }
}

const updateUserDataAPI = async (
    userData: UpdateUserDataProps
): Promise<Response<null>> => {
    const response = await fetchWithAuth(`/user/profile`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData),
    })
    return await response.json()
}

export type VerifyEmailOrPhoneAPIProps = {
    emailOrPhoneNumber: string
    code: string
}
type Result = {
    success: boolean
}

export const verifyEmailOrPhoneAPI = async (
    data: VerifyEmailOrPhoneAPIProps
): Promise<Response<Result>> => {
    const response = await fetchWithAuth(`/user/verify`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    })
    return await response.json()
}
export type ChangePasswordProps = {
    password: string
    newPassword: string
}

export type ChangePasswordResponseType = {
    success: boolean
    error?: {
        code: number
        httpCode: number
        message: string
    }
    snackbar: {
        type: string
        message: string
    }
}

export const changePasswordAPI = async (
    data: ChangePasswordProps
): Promise<ChangePasswordResponseType> => {
    const response = await fetchWithAuth('/user/change-password', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    })
    return await response.json()
}

export const useUserData = () => {
    const [userData, setUserData] = useState<LargeUserDataResult['result']>()

    const {
        data,
        refetch: refetchUserData,
        isLoading,
    } = useQuery({
        queryKey: ['userDataLarge'],
        queryFn: getUserDataAPI,
    })

    useEffect(() => {
        if (data?.success && data?.result) setUserData(data.result)
        else setUserData(null)
    }, [data])

    const { mutate: updateUserData } = useMutation({
        mutationFn: updateUserDataAPI,
        onSuccess: (data) => {
            if (data?.success) toast.success(data?.snackbar?.message)
            else toast.error(data?.snackbar?.message)
            refetchUserData()
        },
        onError: (error) => {
            toast.error('Something went wrong!')
        },
    })

    return {
        userData,
        refetchUserData,
        updateUserData,
        isLoading,
    }
}
