const apiUrl = process.env.NEXT_PUBLIC_BASE_URL

type Props = {
    emailOrPhoneNumber: string
    captchaCode: string
    captchaKey: string
}

// send OTP code for user
export const sendOTP = async (data: Props) =>
    await fetch(`${apiUrl}/auth/send-code?lang=en`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    }).then((r) => r.json())
