import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'

type Props = {
    emailOrPhoneNumber?: string
}

export const forgotPassword = async ({
    emailOrPhoneNumber,
}: Props): Promise<Response<null>> => {
    const response = await fetchWithAuth(`/v1/auth/forgot-password`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            emailOrPhoneNumber,
        }),
    })

    return await response.json()
}
