import { Response } from '../types'

const apiUrl = process.env.NEXT_PUBLIC_API_URL

type Props = {
    emailOrPhoneNumber: string
    captchaCode?: string
    captchaKey?: string
}

type Result = { ts: number }

export async function sendOTP(data: Props): Promise<Response<Result>> {
    const response = await fetch(`${apiUrl}/auth/send-code?lang=en`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    })

    return await response.json()
}
