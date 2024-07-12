'use client'
import { useState, type FC } from 'react'
import GetNumberOrEmailForm from './GetNumberOrEmailForm'
import ChangePasswordForm from './ChangePasswordForm'
import GetVerificationCodeForm from './GetOTPCodeForm'
import ForgetPasswordGetUserNameForm from './ForgetPasswordGetUserNameForm'
import LogoWithText from '../logo/logoWithText'
import EnterPasswordForm from './EnterPasswordForm'
import GetOTPForgetPassword from './GetOTPForgetPassword'
import { useRouter } from 'next/navigation'

export enum FormType {
    getUserName = 'getUserName',
    getVerificationCode = 'getVerificationCode',
    enterPassword = 'enterPassword',
    getUserNameForgetPassword = 'getUserNameForgetPassword',
    getOTPForgetPassword = 'getOTPForgetPassword',
    changePassword = 'changePassword',

    welcome = 'welcome',
}

interface SignInProps {}

const SignIn: FC<SignInProps> = ({}) => {
    const router = useRouter()
    const [displayForm, setDisplayForm] = useState<FormType>(
        FormType.getUserName
    )
    const ShowForm = () => {
        switch (displayForm) {
            case FormType.enterPassword:
                return (
                    <EnterPasswordForm
                        setDisplayForm={(value) => setDisplayForm(value)}
                    />
                )
            case FormType.getUserNameForgetPassword:
                return (
                    <ForgetPasswordGetUserNameForm
                        setDisplayForm={(value) => setDisplayForm(value)}
                    />
                )
            case FormType.getVerificationCode:
                return (
                    <GetVerificationCodeForm
                        setDisplayForm={(value) => setDisplayForm(value)}
                    />
                )
            case FormType.changePassword:
                return (
                    <ChangePasswordForm
                        setDisplayForm={(value) => setDisplayForm(value)}
                    />
                )

            case FormType.getOTPForgetPassword:
                return (
                    <GetOTPForgetPassword
                        setDisplayForm={(value) => setDisplayForm(value)}
                    />
                )
            case FormType.welcome:
                router.push('/welcome')
                break

            default:
                return (
                    <GetNumberOrEmailForm
                        setDisplayForm={(value) => setDisplayForm(value)}
                    />
                )
        }
    }

    return (
        <div className="fixed bottom-0 left-0 right-0 top-0 z-[100] bg-[#E8F2FD]">
            <div className="flex h-[100vh] w-full flex-col justify-between overflow-hidden rounded-3xl bg-white p-4 pb-7 pt-9 lg:my-[5vh] lg:ms-[5vh] lg:h-[90vh] lg:max-w-[430px]">
                <div className="">
                    <LogoWithText />
                </div>

                <div className="h-fit">
                    <ShowForm />
                </div>
                <p className="mx-auto w-60 text-sm font-normal text-[#4b737e]">
                    By signing up, you confirm our{' '}
                    <strong className="mx-1 text-[#000]">Terms of Use</strong>
                    and
                    <strong className="mx-1 text-[#000]">Privacy policy</strong>
                </p>
            </div>
        </div>
    )
}
export default SignIn
