export type NotificationType = {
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
