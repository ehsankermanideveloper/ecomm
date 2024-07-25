'use client'
import useQueryParams from '@/hooks/useQueryParama'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useEffect, type FC } from 'react'
import LogoWithText from '../logo/logoWithText'
import CaptchaCode from './CaptchaCode'
import ChangePasswordForm from './ChangePasswordForm'
import EnterPasswordForm from './EnterPasswordForm'
import ForgetPasswordGetUserNameForm from './ForgetPasswordGetUserNameForm'
import GetNumberOrEmailForm from './GetNumberOrEmailForm'
import GetVerificationCodeForm from './GetOTPCodeForm'
import GetOTPForgetPassword from './GetOTPForgetPassword'
import TextSwiper from './TextSwiper.tsx/TextSwiper'

export enum FormType {
    getUserName = 'getUserName',
    getVerificationCode = 'getVerificationCode',
    enterPassword = 'enterPassword',
    getUserNameForgetPassword = 'getUserNameForgetPassword',
    getOTPForgetPassword = 'getOTPForgetPassword',
    changePassword = 'changePassword',
    captchaCode = 'captchaCode',
    welcome = 'welcome',
}

interface SignInProps {}

const SignIn: FC<SignInProps> = ({}) => {
    const router = useRouter()

    const { param, setParam } = useQueryParams()

    useEffect(() => {
        if (param('form') === FormType.welcome) {
            router.push('/welcome')
        }
    }, [param])

    const ShowForm = () => {
        switch (param('form') as FormType) {
            case FormType.enterPassword:
                return <EnterPasswordForm />
            case FormType.getUserNameForgetPassword:
                return <ForgetPasswordGetUserNameForm />
            case FormType.getVerificationCode:
                return <GetVerificationCodeForm />
            case FormType.changePassword:
                return <ChangePasswordForm />
            case FormType.getOTPForgetPassword:
                return <GetOTPForgetPassword />
            case FormType.captchaCode:
                return <CaptchaCode />
            
            default:
                return <GetNumberOrEmailForm />
        }
    }

    return (
        <div className="fixed bottom-0 left-0 right-0 top-0 z-[100] flex flex-row bg-[#E8F2FD] p-0 lg:p-9">
            <div className="flex h-[100vh] w-full flex-col justify-between overflow-hidden rounded-3xl bg-white p-4 pb-7 pt-9 lg:h-full lg:max-w-[430px]">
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
            <div className="relative hidden h-full w-full grid-cols-3 grid-rows-3 divide-x-[1px] divide-y-[1px] divide-[#C0DAFD] p-4 lg:grid">
                <div className="absolute bottom-0 start-5 z-[100] h-fit w-fit max-w-[600px]">
                    <TextSwiper />
                </div>

                <div className="p-4">
                    <Image
                        alt=""
                        src={'/images/auth/1.svg'}
                        width={200}
                        height={200}
                        className="animate-spin1 h-full w-full"
                    />
                </div>
                <div className="p-10"></div>
                <div className="p-10"></div>
                <div className="p-10"></div>
                <div className="p-10">
                    <Image
                        alt=""
                        src={'/images/auth/2.svg'}
                        width={200}
                        height={200}
                        className="h-full w-full"
                    />
                </div>
                <div className="p-10">
                    <Image
                        alt=""
                        src={'/images/auth/3.svg'}
                        width={200}
                        height={200}
                        className="h-full w-full"
                    />
                </div>
                <div className="p-10">
                    <Image
                        alt=""
                        src={'/images/auth/4.svg'}
                        width={200}
                        height={200}
                        className="h-full w-full"
                    />
                </div>
                <div className="p-10"></div>
                <div className="p-10">
                    <Image
                        alt=""
                        src={'/images/auth/5.svg'}
                        width={200}
                        height={200}
                        className="h-full w-full"
                    />
                </div>
            </div>
        </div>
    )
}
export default SignIn
