'use client'
import api from '@/lib/api'
import { getSession } from '@/utils/session'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { useMutation, useQuery } from '@tanstack/react-query'
import { useEffect, useState } from 'react'

type Props = {
    accessToken: string
}

export const getUserDataInit = async (data: Props) => {
    const { accessToken } = await getSession()
    const res = await api(`/user/init?lang=en`, {
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${accessToken}`,
        },
    })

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
): Promise<UpdateUserDataResultProps> => {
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
export type VerifyEmailOrPhoneAPIResponseSuccess = {
    success: boolean
    snackbar: {
        type: string
        message: {}
    }
}
export type VerifyEmailOrPhoneAPIResponseFailure = {
    success: boolean
    error: {
        code: number
        httpCode: number
        message: string
    }
    snackbar: {
        type: string
        message: string
    }
}

export const verifyEmailOrPhoneAPI = async (
    data: VerifyEmailOrPhoneAPIProps
): Promise<
    VerifyEmailOrPhoneAPIResponseSuccess | VerifyEmailOrPhoneAPIResponseFailure
> => {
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

    const { data, refetch: refetchUserData } = useQuery({
        queryKey: ['userDataLarge'],
        queryFn: getUserDataAPI,
    })

    useEffect(() => {
        if (data?.success && data?.result) setUserData(data.result)
    }, [data])

    const { mutate: updateUserData } = useMutation({
        mutationFn: updateUserDataAPI,

        onSuccess: () => {
            refetchUserData()
        },
        onError: (error: any) => {
            console.log(error.message)
        },
    })

    return {
        userData,
        refetchUserData,
        updateUserData,
    }
}
