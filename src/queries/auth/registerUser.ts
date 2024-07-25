const apiUrl= process.env.NEXT_PUBLIC_BASE_URL;


type Props = {
    token: string;
    phoneNumberOrEmail: string;
    password: string;
    userType: "saloons" | "customers" | "admin" | "beauticians";
};

// register user
export const registerUser = async ({
    phoneNumberOrEmail,
    password,
    token,
    userType,
}: Props) =>
    await fetch(`${apiUrl}/auth/register?userType=${userType}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, password, phoneNumberOrEmail }),
    }).then((r) => r.json());
