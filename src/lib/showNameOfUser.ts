'use client'
import { InitUserDataType } from '@/_types/user'

export const showNameOfUser = (
    user: InitUserDataType['user']
): string | null => {
    if (!user) return null

    const { firstName, lastName, email, phone } = user

    if (firstName && lastName) return `${firstName} ${lastName}`
    if (email) return email
    if (phone) return phone
    return null
}
