const apiUrl = process.env.NEXT_PUBLIC_BASE_URL

export enum typeOfAction {
    FORGOTPASSWORD = 'FORGOTPASSWORD',
    SIGNIN = 'SIGNIN',
    SIGNUP = 'SIGNUP',
}

type Props = {
    emailOrPhoneNumber: string
    code: string
    type: string
}
// verify OTP code
export const verifyOTP = async (data: Props) =>
    await fetch(`${apiUrl}/auth/verify-code?lang=en`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    }).then((r) => r.json())
