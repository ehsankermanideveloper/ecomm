import { InitUserDataType, LargeUserDataResult } from '@/_types/user'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'


   

export const getUserDataInit = async (): Promise<Response<InitUserDataType>> => {
    return await fetchWithAuth(`/user/init`, {
        headers: {
            'Content-Type': 'application/json',
        },
    }).then((r) => r.json())
}

export enum VerifyStatus {
    REJECTED = 1,
    PENDING = 2,
    VERIFIED = 3,
}


export const getUserDataAPI = async (): Promise<Response<LargeUserDataResult>> => {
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

export const updateUserDataAPI = async (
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

export type CreatePasswordProps = {
    password: string
}

export const createPasswordAPI = async (
    data: CreatePasswordProps
): Promise<ChangePasswordResponseType> => {
    const response = await fetchWithAuth('/user/set-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    })
    return await response.json()
}
