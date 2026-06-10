import { useQuery } from '@tanstack/react-query'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'

export type NotificationsMenuType = {
    count: string
    type: 'account' | 'all'
    label: string
}

enum PriorityEnum {
    HIGH = 'HIGH',
    MEDIUM = 'MEDIUM',
    LOW = 'LOW',
}

export type NotificationsType = {
    id: string
    createdAt: string
    title: string
    content: string
    subject: 'order_status_updated' | 'order_created' | 'new_login'
    type: 'order' | 'account'
    status: 'READ' | 'UNREAD'
    priority: PriorityEnum
    priorityMetadata: {
        value: PriorityEnum
        title: 'متوسط'
        variant: 'info'
    }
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

    return useQuery({
        queryKey: ['notifications'],
        queryFn: async (): Promise<Response<NotificationsResultType>> =>
            await fetchWithAuth(
                `/v1/notifications/in-app?offset=${p}&size=${s}`
            ).then((res) => res.json()),
        refetchInterval: 5000,
        refetchIntervalInBackground: true,
    })
}
