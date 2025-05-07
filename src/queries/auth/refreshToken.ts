const apiUrl = process.env.NEXT_PUBLIC_API_URL


type Props = {
    token?: string
    lang?: string
}

export const refreshTokenApi = async ({ token }: Props) => {
    const response = await fetch(`${apiUrl}/v1/auth/refresh`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            accept: 'application/json',
        },
        body: JSON.stringify({
            token,
        }),
    })
    return response.json()
}
