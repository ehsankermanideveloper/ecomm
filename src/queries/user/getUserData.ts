import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'

export type InitUserResult = {
    user: {
        firstName: string
        lastName: string
        birthDate: string
        phone: string
        email: string
        status: number
        avatarUrl: string | null
        roleId: string
        hasPassword: boolean
    }
    dateTime: string
    isLoggedIn: boolean
    notification: {
        count: number
        list: [
            {
                id: string
                createdAt: string
                title: string
                content: string
                subject: string
                type: string
                status: string
                priority: string
                createdBy: 'SYSTEM'
            },
            {
                id: string
                createdAt: string
                title: string
                content: string
                subject: string
                type: string
                status: string
                priority: string
                createdBy: string
            },
            {
                id: string
                createdAt: string
                title: string
                content: string
                subject: 'new_login'
                type: 'account'
                status: 'UNREAD'
                priority: 'MEDIUM'
                createdBy: 'SYSTEM'
            },
        ]
    }
    order: {
        count: 0
    }
    review: {
        count: 0
    }
    permissions: [
        'ROLE_CREATE',
        'ROLE_READ_SINGLE',
        'ROLE_PERMISSION_DELETE',
        'ROLE_PERMISSION_CREATE',
        'BRAND_ATTACHMENT_ADD',
        'PERMISSION_UPDATE_STATUS',
        'BRAND_READ_SINGLE',
        'BRAND_CREATE',
        'FIELD_UPDATE',
        'CATEGORY_UPDATE',
        'CATEGORY_DELETE',
        'CATEGORY_UPDATE_FEATURED',
        'CATEGORY_READ_SINGLE',
        'FIELD_READ_ALL',
        'FIELD_READ_SINGLE',
        'PRODUCT_READ_SINGLE',
        'PRODUCT_READ_FILTERED',
        'PRODUCT_CREATE',
        'BRAND_ATTACHMENT_ADD',
        'CATEGORY_UPDATE',
        'FIELD_UPDATE',
        'PRODUCT_READ_FILTERED',
        'ROLE_READ_SINGLE',
        'BRAND_CREATE',
        'CATEGORY_UPDATE',
        'ROLE_CREATE',
        'ROLE_PERMISSION_CREATE',
        'PERMISSION_READ_ALL',
        'REVIEW_READ_ALL',
        'BRAND_READ_ALL',
        'CATEGORY_READ_ALL',
        'BRAND_READ_SINGLE',
        'CATEGORY_DELETE',
        'PRODUCT_INSTANCE_UPDATE',
        'ROLE_READ_SINGLE',
        'ROLE_READ_ALL',
        'PERMISSION_UPDATE_STATUS',
        'PRODUCT_READ_ALL',
        'PRODUCT_READ_SINGLE',
        'PRODUCT_READ_FILTERED',
        'PRODUCT_CREATE',
        'PRODUCT_UPDATE',
        'PRODUCT_DELETE',
        'PRODUCT_GALLERY_REMOVE',
        'PRODUCT_GALLERY_ADD',
        'IN_APP_NOTIFICATION_READ_ALL',
        'ROLE_READ_ALL',
        'ROLE_READ_SINGLE',
        'ROLE_CREATE',
        'IN_APP_NOTIFICATION_READ_ALL',
        'ROLE_READ_SINGLE',
        'IN_APP_NOTIFICATION_READ_ALL',
        'IN_APP_NOTIFICATION_READ_ALL',
    ]
}

export const getUserDataInit = async (): Promise<Response<InitUserResult>> => {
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
export const getUserDataAPI = async (): Promise<LargeUserDataResult> => {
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
