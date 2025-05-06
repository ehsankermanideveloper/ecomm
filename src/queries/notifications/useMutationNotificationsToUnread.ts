import { useMutation } from '@tanstack/react-query'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'

type NotificationsToUnread = {
    inAppIds: string[]
}

export default function useMutationNotificationsToUnread({
    inAppIds,
}: NotificationsToUnread) {
    return useMutation({
        mutationKey: ['notificationToRead'],
        mutationFn: async (): Promise<Response<null>> =>
            await fetchWithAuth('/v1/notifications/in-app/mark-as-unread', {
                method: 'PUT',
                body: JSON.stringify({ inAppIds }),
                headers: {
                    'Content-Type': 'application/json',
                },
            }).then((r) => r.json()),
    })
}
