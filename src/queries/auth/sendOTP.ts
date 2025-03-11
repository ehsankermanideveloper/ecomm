import { useMutation } from '@tanstack/react-query'
import { Response } from '../types'
import useParams, { ParamsEnum } from '@/components/auth/hooks/useParams'
import { toast } from 'react-toastify'
import { FormType } from '@/components/auth/AuthModal'

const apiUrl = process.env.NEXT_PUBLIC_API_URL

type Props = {
    emailOrPhoneNumber: string
    captchaCode?: string
    captchaKey?: string
}

type Result = { ts: number; message?: string }

export async function sendOTP(data: Props): Promise<Response<Result>> {
    const response = await fetch(`${apiUrl}/auth/send-code`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    })

    return await response.json()
}

export const useSendOTP = () => {
    const { param, setParamsFn } = useParams()
    const type = param(ParamsEnum.type)
    const { data, mutate, error, isPending } = useMutation({
        mutationFn: sendOTP,
        onSuccess: ({ success, result }) => {
            if (success) {
                setParamsFn({
                    codeTime: result?.ts ?? '',
                    formType: FormType.getVerificationCode,
                })
            } else {
                toast.info(result?.message)
                setParamsFn({
                    codeTime: result?.ts ?? '',
                    formType: FormType.getVerificationCode,
                })
            }
        },
    })

    return { data, mutate, error, isPending }
}
