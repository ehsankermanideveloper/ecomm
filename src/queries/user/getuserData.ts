import fetchWithAuth from "../fetchWithAuth/fetchWithAuth"

const apiUrl = process.env.NEXT_PUBLIC_BASE_URL

type Props = {
    accessToken: string
}

export const getUserDataInit = async (data: Props) => {
    const response = await fetchWithAuth(`${apiUrl}/user/init?lang=en`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${data.accessToken}`,
        },
    })

    if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData?.snackbar?.message || 'Get data failed')
    }

    return await response.json()
}
