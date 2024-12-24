import { useQuery } from "@tanstack/react-query";
import fetchWithAuth from "../fetchWithAuth/fetchWithAuth";
import { Response } from "../types";

export type NotificationIDResultType = {
    title: string;
    content: string;
    subject: string;
    type: string;
    status: "READ" | "UNREAD";
    priority: "MEDIUM" | "LOW" | "HIGH";
    templateId: string;
    userId: string;
    id: string;
    createdAt: string;
    updatedAt: string;
    deletedAt: string;
    createdBy: "SYSTEM" | "ADMIN";
    senderId: string;
};

type NotificationIDProps = {
    id?: string|null;
};

export default function useNotificationId({ id }: NotificationIDProps) {
    const { data, error, isError, isFetched, isLoading } = useQuery({
        queryKey: ["notification", id],
        queryFn: async (): Promise<Response<NotificationIDResultType>> =>
            await fetchWithAuth(`/notifications/in-app/${id}`).then((res) =>
                res.json()
            ),
    });

    return { data, error, isError, isFetched, isLoading };
}
