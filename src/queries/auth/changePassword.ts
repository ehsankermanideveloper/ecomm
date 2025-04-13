import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'

const apiUrl = process.env.NEXT_PUBLIC_API_URL

type Props = {
    token: string
    password: string
}

type Result = {
    success: true
    snackbar: {
        type: string
        message: string
    }
}

export const changePassword = async (
    data: Props
): Promise<Response<Result>> => {
    const response = await fetchWithAuth(`/auth/change-password`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    })

    return response.json()
}
