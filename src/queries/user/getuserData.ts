import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'

type Props = {
    accessToken: string
}

export const getUserDataInit = async (data: Props) => {
    const response = await fetchWithAuth(`/user/init?lang=en`, {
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
