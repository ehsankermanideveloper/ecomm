import { useMutation } from "@tanstack/react-query";
import fetchWithAuth from "../fetchWithAuth/fetchWithAuth";
import { Response } from "../types";

type NotificationsToRead = {
    inAppIds: string[];
};

export default function useMutationNotificationsToRead({
    inAppIds,
}: NotificationsToRead) {
    return useMutation({
        mutationKey: ["notificationToRead"],
        mutationFn: async (): Promise<Response<null>> =>
            await fetchWithAuth("/notifications/in-app/mark-as-read", {
                method: "PUT",
                body: JSON.stringify({ inAppIds }),
                headers: {
                    "Content-Type": "application/json",
                },
            }).then((r) => r.json()),
    });
}
