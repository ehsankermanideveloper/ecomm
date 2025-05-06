import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'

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
    const response = await fetchWithAuth(`/v1/auth/change-password`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    })

    return response.json()
}
