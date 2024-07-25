const apiUrl= process.env.NEXT_PUBLIC_BASE_URL;

type Props = {
    token: string;
    newPassword: string;
    userType: "saloons" | "customers" | "admin" | "beauticians";
};

export const forgotPassword = async ({ token, newPassword, userType }: Props) =>
    await fetch(`${apiUrl}/auth/forgot-password?userType=${userType}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, newPassword }),
    }).then((r) => r.json());
