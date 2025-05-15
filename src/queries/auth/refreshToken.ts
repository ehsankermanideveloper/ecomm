const apiUrl = process.env.NEXT_PUBLIC_API_URL

type Props = {
    token?: string
}

export const refreshTokenApi = async ({ token }: Props) => {
    return await fetch(`${apiUrl}/v1/auth/refresh`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            accept: 'application/json',
        },
        body: JSON.stringify({ token }),
    }).then((res) => res.json())
}
