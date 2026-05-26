import { LocaleCode } from '@/hooks/useLocale'
import { NotificationType } from './notification'
import { ThemeEnum } from '@/queries/user/getUserData'
import { UserAgeRangeEnum } from '@/queries/auth'
import { PhoneNumber } from '@/queries/types';

export enum VerifyStatus {
    REJECTED = 1,
    PENDING = 2,
    VERIFIED = 3,
}

export enum UserDeletionRequestStatusEnum {
    PENDING_CONFIRMATION = 'PENDING_CONFIRMATION',
    CONFIRMED = 'CONFIRMED',
    CANCELED = 'CANCELED',
}

export type InitUserDataType = {
    user: {
        id: string
        createdAt: string
        defaultLanguage: LocaleCode
        firstName: string
        lastName: string
        birthDate: string
        ageRange?: UserAgeRangeEnum
        phone: string
        phoneFormatted:PhoneNumber
        email: string
        status: number
        avatarUrl: string | null
        roleId: string
        hasPassword: boolean
        serialId: string
        verifiedEmail: VerifyStatus
        idNumber: string
        verifiedIdNumber: VerifyStatus
        verifiedPhone: VerifyStatus
        suspendReason: string
        suspendReasonTitle: string
        deletionRequestRemaining?: number
        deletionRequestStatus?: UserDeletionRequestStatusEnum
        deletionRequestCreatedAt?: string
        passwordUpdatedAt?: null | string
        roleName?: string
        rolePortal?: string
        signInPreference?: 'otp'
        theme?: ThemeEnum
        isAfgPhone: boolean
    }
    address?: {
        isActive: boolean
        id: string
        postalAddress: string
        additionalForAddress: string
        postalCode: string
        location: {
            latitude: number
            longitude: number
        }
        city: {
            id: string
            name: string
            zipCode: number
        }
        state: {
            isActive: boolean
            id: string
            name: string
        }
        country: {
            id: string
            name: string
        }
    }
    dateTime: string
    isLoggedIn: boolean
    notification: NotificationType
    order: {
        count: number
    }
    review: {
        count: number
    }
    sellerPortal?: boolean
}
