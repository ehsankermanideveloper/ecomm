const apiUrl = process.env.NEXT_PUBLIC_BASE_URL

type Props = {
    emailOrPhoneNumber: string
    password: string
}
// user login with email or phone number
export const loginByPassword = async (data: Props) =>
    await fetch(`${apiUrl}/auth/signIn?lang=en}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    }).then((r) => r.json())
