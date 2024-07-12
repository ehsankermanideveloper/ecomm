'use client'
import { useRouter } from 'next/navigation'
import { useEffect, useState, type FC } from 'react'
import LogoWithText from '../logo/logoWithText'
import ChangePasswordForm from './ChangePasswordForm'
import EnterPasswordForm from './EnterPasswordForm'
import ForgetPasswordGetUserNameForm from './ForgetPasswordGetUserNameForm'
import GetNumberOrEmailForm from './GetNumberOrEmailForm'
import GetVerificationCodeForm from './GetOTPCodeForm'
import GetOTPForgetPassword from './GetOTPForgetPassword'
import Image from 'next/image'
import TextSwiper from './TextSwiper.tsx/TextSwiper'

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
    const [shouldNavigate, setShouldNavigate] = useState<boolean>(false)

    useEffect(() => {
        if (displayForm === FormType.welcome) {
            router.push('/welcome')
        }
    }, [displayForm, router])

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
            default:
                return (
                    <GetNumberOrEmailForm
                        setDisplayForm={(value) => setDisplayForm(value)}
                    />
                )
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
            <div className="hidden relative h-full w-full grid-cols-3 grid-rows-3 divide-x-[1px] divide-y-[1px] divide-[#C0DAFD] lg:grid p-4">
               <div className='absolute z-[100] max-w-[600px] w-fit h-fit start-5 bottom-0'>

                <TextSwiper/>
               </div>
                
                <div className="p-4">
                    <Image
                        alt=""
                        src={'/images/auth/1.svg'}
                        width={200}
                        height={200}
                        className="h-full w-full animate-spin1"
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
                        className="h-full w-full "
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
