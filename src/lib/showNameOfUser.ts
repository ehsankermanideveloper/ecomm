import { UserDataType } from '@/queries/auth/useUserData'

export const showNameOfUser = (user: UserDataType['user']): string | null => {
    if (!user) return null

    const { firstName, lastName, email, phone } = user

    if (firstName && lastName) return `${firstName} ${lastName}`
    if (email) return email
    if (phone) return phone
    return null
}
