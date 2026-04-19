'use client'

import { useMutation } from '@tanstack/react-query'
import fetchWithAuth from '../../../../../queries/fetchWithAuth/fetchWithAuth'

const sendDeletionOTP = async () => {
    const response =  await fetchWithAuth(
        '/v1/user/deletion/send-otp-code',
        {
            method:"POST",
        }
    )
    return response.json()
}

export function useSendDeletionOTP() {
    return useMutation({
        mutationFn: sendDeletionOTP,
    })
}

export interface VerifyDeletionOTPRequest {
    code: string
}

const verifyDeletionOTP = async (payload: VerifyDeletionOTPRequest) => {
    const response =  await fetchWithAuth(
        '/v1/user/deletion/verify-code',
        {
            method:"POST",
            body:JSON.stringify(payload),
            headers: { 'Content-Type': 'application/json' },
        }
    )
    return response.json()
}

export function useVerifyDeletionOTP() {
    return useMutation({
        mutationFn: verifyDeletionOTP,
    })
}