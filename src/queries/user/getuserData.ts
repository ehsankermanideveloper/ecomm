import api from '@/lib/api'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { getSession } from '@/utils/session'

const apiUrl = process.env.NEXT_PUBLIC_BASE_URL

type Props = {
    accessToken: string
}

export const getUserDataInit = async (data: Props) => {
    const { accessToken } = await getSession()
    // const response = await fetchWithAuth(`${apiUrl}/user/init?lang=en`)

    // if (!response.ok) {
    //     const errorData = await response.json()
    //     throw new Error(errorData?.snackbar?.message || 'Get data failed')
    // }

    // return await response.json()

    const res = await api(`/user/init?lang=en`, {
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${accessToken}`,
        },
    })

    return res
}
