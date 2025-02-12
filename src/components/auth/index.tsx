'use client'
import useQueryParams from '@/hooks/useQueryParams'
import Image from 'next/image'
import { useEffect, type FC } from 'react'
import LogoWithText from '../logo/logoWithText'
import CaptchaCode from './CaptchaCode'
import ChangePasswordForm from './ChangePasswordForm'
import EnterPasswordForm from './EnterPasswordForm'
import ForgetPasswordGetUserNameForm from './ForgetPasswordGetUserNameForm'
import GetNumberOrEmailForm from './GetNumberOrEmailForm'
import GetVerificationCodeForm from './GetOTPCodeForm'

import { Link, useRouter } from '@/navigation'
import { selectAuth } from '@/redux/auth/authSlice'
import { useTranslations } from 'next-intl'
import { shallowEqual, useSelector } from 'react-redux'
import TextSwiper from './TextSwiper.tsx/TextSwiper'
import useParams, { ParamsEnum } from './hooks/useParams'

export enum FormType {
    getUserName = 'getUserName',
    getVerificationCode = 'getVerificationCode',
    enterPassword = 'enterPassword',
    getUserNameForgetPassword = 'getUserNameForgetPassword',
    changePassword = 'changePassword',
    captchaCode = 'captchaCode',
    welcome = 'welcome',
}

interface SignInProps {}

const SignIn: FC<SignInProps> = ({}) => {
    const router = useRouter()
    const userData = useSelector(selectAuth, shallowEqual)
    const user = userData?.user
    const translateAuth = useTranslations('auth')
    const { param } = useParams()
    const formType = param(ParamsEnum.formType)
    const backUrl = param(ParamsEnum.backUrl)
    useEffect(() => {
        if (
            user &&
            formType !== FormType.getUserNameForgetPassword &&
            formType !== FormType.captchaCode &&
            formType !== FormType.changePassword &&
            formType !== FormType.getVerificationCode
        )
            // @ts-expect-error
            router.push(`/${backUrl ?? '/'}`)
    }, [user, backUrl, formType])

    useEffect(() => {
        if (formType === FormType.welcome) {
            router.push('/welcome')
        }
    }, [formType])

    const ShowForm = () => {
        switch (formType as FormType) {
            case FormType.enterPassword:
                return <EnterPasswordForm />
            case FormType.getUserNameForgetPassword:
                return <ForgetPasswordGetUserNameForm />
            case FormType.getVerificationCode:
                return <GetVerificationCodeForm />
            case FormType.changePassword:
                return <ChangePasswordForm />
            case FormType.captchaCode:
                return <CaptchaCode />
            default:
                return <GetNumberOrEmailForm />
        }
    }

    return (
        <div className="fixed bottom-0 left-0 right-0 top-0 z-[100] flex flex-row bg-[#E8F2FD] p-0 lg:p-9">
            <div className="flex h-[100vh] w-full flex-col justify-between overflow-hidden rounded-3xl bg-white p-4 pb-7 pt-9 lg:h-full lg:max-w-[26.875rem]">
                <div className="">
                    <LogoWithText />
                </div>

                <div className="h-fit">
                    <ShowForm />
                </div>
                <div className="flex flex-col items-center">
                    <p className="text-sm font-normal text-[#4b737e]">
                        {translateAuth('terms-1')}
                    </p>
                    <Link
                        // @ts-expect-error
                        href={'/terms'}
                        className="flex gap-1 text-grayscale-950"
                    >
                        <div
                            dangerouslySetInnerHTML={{
                                __html: translateAuth.raw('terms-2'),
                            }}
                        />
                    </Link>
                </div>
            </div>
            <div className="relative hidden h-full w-full grid-cols-3 grid-rows-3 divide-x-[0.0625rem] divide-y-[0.0625rem] divide-[#C0DAFD] p-4 lg:grid">
                <div className="absolute bottom-0 start-5 z-[100] h-fit w-fit max-w-[37.5rem]">
                    <TextSwiper />
                </div>

                <div className="p-4">
                    <Image
                        alt=""
                        src={'/images/auth/1.svg'}
                        priority={false}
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
                        priority={false}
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
                        priority={false}
                        height={200}
                        className="h-full w-full"
                    />
                </div>
                <div className="p-10">
                    <Image
                        alt=""
                        src={'/images/auth/4.svg'}
                        width={200}
                        priority={false}
                        height={200}
                        className="h-full w-full"
                    />
                </div>
                <div className="p-10"></div>
                <div className="p-10">
                    <Image
                        alt=""
                        src={'/images/auth/5.svg'}
                        priority={false}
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
