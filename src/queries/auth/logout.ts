import fetchWithAuth from "../fetchWithAuth/fetchWithAuth"

const apiUrl = process.env.NEXT_PUBLIC_BASE_URL

type Props = {
    refreshToken: string
}

export const logoutUser = async (data: Props) => {
    const response = await fetchWithAuth(
        `${apiUrl}/auth/logout?token=${data.refreshToken}`,
        {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
        }
    )

    if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData?.snackbar?.message || 'Get data failed')
    }

    return await response.json()
}
