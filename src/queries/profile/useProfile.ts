import { useMutation } from '@tanstack/react-query'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'

export type ResultRequestCode = {
    ts: number
    message?: string
    hasPassword?: boolean
    type: string
    ttl: number
}

export default function useProfile() {
    const requestCode = useMutation({
        mutationKey: ['deletion-otp'],
        mutationFn: async (): Promise<Response<ResultRequestCode>> =>
            await fetchWithAuth(`/v1/user/deletion/send-otp-code`, {
                method: 'POST',
            }).then((r) => r.json()),
    })

    const verifyCode = useMutation({
        mutationKey: ['deletion-verify'],
        mutationFn: async (data: { code: string }): Promise<Response<null>> =>
            await fetchWithAuth(`/v1/user/deletion/verify-code`, {
                method: 'POST',
                body: JSON.stringify(data),
                headers: { 'Content-Type': 'application/json' },
            }).then((r) => r.json()),
    })

    const cancelDeletion = useMutation({
        mutationKey: ['deletion-cancel'],
        mutationFn: async (): Promise<Response<null>> =>
            await fetchWithAuth(`/v1/user/deletion/cancel`, {
                method: 'DELETE',
            }).then((r) => r.json()),
    })

    const requestDeletion = useMutation({
        mutationKey: ['deletion-request'],
        mutationFn: async (): Promise<Response<null>> =>
            await fetchWithAuth(`/v1/user/deletion/request`, {
                method: 'POST',
            }).then((r) => r.json()),
    })

    return { requestCode, verifyCode, cancelDeletion, requestDeletion }
}
