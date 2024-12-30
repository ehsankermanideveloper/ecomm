import { NotificationType } from './notification'

export enum VerifyStatus {
    REJECTED = 1,
    PENDING = 2,
    VERIFIED = 3,
}

export type InitUserDataType = {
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
        serialId: string
        verifiedEmail: VerifyStatus
        idNumber: string
        verifiedIdNumber: VerifyStatus
        verifiedPhone: VerifyStatus
        suspendReason: string
        suspendReasonTitle: string
    }
    dateTime: string
    isLoggedIn: boolean
    notification: NotificationType
    order: {
        count: 0
    }
    review: {
        count: 0
    }
}
