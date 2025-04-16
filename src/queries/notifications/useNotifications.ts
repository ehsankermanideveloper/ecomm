import { useQuery } from '@tanstack/react-query'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'

export type NotificationsMenuType = {
    count: string
    type: 'account' | 'all'
    label: string
}
export type NotificationsType = {
    id: string
    createdAt: string
    title: string
    content: string
    subject: 'order_status_updated' | 'order_created' | 'new_login'
    type: 'order' | 'account'
    status: 'READ' | 'UNREAD'
    priority: 'HIGH' | 'LOW' | 'MEDIUM'
    createdBy: 'SYSTEM' | 'ADMIN'
    label?: string
}

export type NotificationsResultType = {
    types: NotificationsMenuType[]
    notifications: NotificationsType[]
}

type NotificationsProps = {
    page?: number
    size?: number
}

export default function useNotifications({
    page,
    size,
}: NotificationsProps = {}) {
    const p = page ?? 0
    const s = size ?? 20

    const { data, error, isError, isFetched, isLoading } = useQuery({
        queryKey: ['notifications'],
        queryFn: async (): Promise<Response<NotificationsResultType>> =>
            await fetchWithAuth(
                `/notifications/in-app?offset=${p}&size=${s}`
            ).then((res) => res.json()),
        refetchInterval: 5000,
        refetchIntervalInBackground: true,
    })

    return { data, error, isError, isFetched, isLoading }
}
