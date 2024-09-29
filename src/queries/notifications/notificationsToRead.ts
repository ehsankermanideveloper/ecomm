import fetchWithAuth from "../fetchWithAuth/fetchWithAuth";
import { Response } from "../types";

type NotificationsToRead = {
    inAppIds: string[];
};

export default async function notificationsToRead({
    inAppIds,
}: NotificationsToRead): Promise<Response<null>> {
    return await fetchWithAuth("/notifications/in-app/mark-as-read", {
        method: "PUT",
        body: JSON.stringify({ inAppIds }),
        headers: {
            "Content-Type": "application/json",
        },
    }).then((r) => r.json());
}
