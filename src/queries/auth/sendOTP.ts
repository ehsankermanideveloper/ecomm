import { useMutation } from '@tanstack/react-query'
import { toast } from 'react-toastify'
import { Response } from '../types'
import { InputType } from '@/components/auth/VerifyEmailOrMobile'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'

const apiUrl = process.env.NEXT_PUBLIC_API_URL

type Props = {
    emailOrPhoneNumber: string
    captchaCode?: string
    captchaKey?: string
    otpRequired?:boolean
}

type Result = {
     ts: number;
      message?: string 
      hasPassword?:boolean
      type:InputType
    }

export async function sendOTP(data: Props): Promise<Response<Result>> {
    const response = await fetchWithAuth(`/auth/send-code`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    })

    return await response.json()
}

export const useSendOTP = () => {
   
    const { data, mutate, error, isPending } = useMutation({
        mutationFn: sendOTP,
        onSuccess: ({ success,error, result }) => {
            if (!success) {                
                toast.info(result?.message)
            }
        },
    })

    return { data, mutate, error, isPending }
}
