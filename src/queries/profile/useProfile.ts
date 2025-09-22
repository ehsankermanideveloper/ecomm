import { useMutation } from '@tanstack/react-query'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'

export type ResultRequestCode = {
    ts: number
    message: string
    hasPassword: boolean
    type: string
    ttl: number
}

export default function useProfile() {
    const requestCode = useMutation({
        mutationFn: async (): Promise<Response<ResultRequestCode>> =>
            await fetchWithAuth(`/v1/user/deletion/send-otp-code`, {
                method: 'POST',
            }).then((r) => r.json()),
    })

    const verifyCode = useMutation({
        mutationFn: async (data: { code: string }): Promise<Response<null>> =>
            await fetchWithAuth(`/v1/user/deletion/verify-code`, {
                method: 'POST',
                body: JSON.stringify(data),
            }).then((r) => r.json()),
    })

    const cancelDeletion = useMutation({
        mutationFn: async (): Promise<Response<null>> =>
            await fetchWithAuth(`/v1/user/deletion/cancel`, {
                method: 'DELETE',
            }).then((r) => r.json()),
    })

    return { requestCode, verifyCode, cancelDeletion }
}
