import { useQuery } from '@tanstack/react-query'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'
import { NotificationsType } from '../notifications/useNotifications'

type UserDataType = {
    user: {
        firstName: string
        lastName: string
        birthDate: string
        phone: string
        email: string
        status: 2
        avatarUrl: string
    }
    dateTime: string
    isLoggedIn: boolean
    notification: {
        count: number
        list: NotificationsType[]
    }
}

export default function useUserData() {
    const { data, isPending } = useQuery({
        queryKey: ['userData'],
        queryFn: async (): Promise<Response<UserDataType>> =>
            await fetchWithAuth('/user/init?lang=en').then((r) => r.json()),
    })
    return { data, isPending }
}
