import fetchWithAuth from "../fetchWithAuth/fetchWithAuth"

const apiUrl = process.env.NEXT_PUBLIC_BASE_URL

type Props = {
    emailOrPhoneNumber: string
    captchaCode: string
    captchaKey: string
}

// send OTP code for user
export const sendOTP = async (data: Props) => {
    const response = await fetchWithAuth(`${apiUrl}/auth/send-code?lang=en`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    })
    if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData?.snackbar?.message || 'Login failed')
    }

    return await response.json()
}
