export type NotificationsType = {
    types: {
        count: string;
        type: "account";
    }[];
    notifications: {
        id: string;
        createdAt: string;
        title: string;
        subject: "order_status_updated" | "order_created" | "new_login";
        type: "order" | "account";
        status: "READ" | "UNREAD";
        priority: "HIGH" | "LOW" | "MEDIUM";
        createdBy: "SYSTEM" | "ADMIN";
    }[];
};

export default {
    types: [
        {
            count: "3",
            type: "account",
        },
    ],
    notifications: [
        {
            id: "94e8afb0-6975-4aa6-908d-ca7283ed45a5",
            createdAt: "2024-09-28T11:53:01.424Z",
            title: "Your Order Has Been Updated",
            subject: "order_status_updated",
            type: "order",
            status: "READ",
            priority: "HIGH",
            createdBy: "SYSTEM",
        },
        {
            id: "7e27b962-8228-4413-a827-e7d99cde8af5",
            createdAt: "2024-09-28T11:29:05.770Z",
            title: "New Login to Your Account",
            subject: "new_login",
            type: "account",
            status: "UNREAD",
            priority: "MEDIUM",
            createdBy: "SYSTEM",
        },
        {
            id: "c6b3d068-7ae9-4cea-ac09-46af3c39e916",
            createdAt: "2024-09-28T11:26:38.929Z",
            title: "New Login to Your Account",
            subject: "new_login",
            type: "account",
            status: "UNREAD",
            priority: "MEDIUM",
            createdBy: "SYSTEM",
        },
        {
            id: "acf17eae-abfe-47cb-af2a-0b18092bd3ce",
            createdAt: "2024-09-28T11:24:13.724Z",
            title: "New Login to Your Account",
            subject: "new_login",
            type: "account",
            status: "UNREAD",
            priority: "MEDIUM",
            createdBy: "SYSTEM",
        },
    ],
} as NotificationsType;
