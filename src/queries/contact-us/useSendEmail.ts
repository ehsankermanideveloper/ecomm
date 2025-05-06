import { useMutation } from '@tanstack/react-query'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'

export type SendEmailBodyType = {
    email: string
    phone: string
    name: string
    content: string
}

export const sendEmailFetch = async (
    body: SendEmailBodyType
): Promise<Response<null>> =>
    await fetchWithAuth(`/v1/market/contact-us`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
    }).then((r) => r.json())

export default function useSendEmail() {
    return useMutation({
        mutationFn: sendEmailFetch,
    })
}
