const apiUrl = process.env.NEXT_PUBLIC_BASE_URL

type Props = {
    token: string
    password: string
}

export const changePassword = async (data: Props) =>
    await fetch(`${apiUrl}/auth/change-password?lang=en`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    }).then((r) => r.json())
