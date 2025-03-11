'use client'

import { useEffect, useState } from 'react'
import bgImage from '../../../public/images/auth/bgAuth.png'
import CaptchaCode from './CaptchaCode'
import ChangePasswordForm from './ChangePasswordForm'
import EnterPasswordForm from './EnterPasswordForm'
import ForgetPasswordGetUserNameForm from './ForgetPasswordGetUserNameForm'
import GetNumberOrEmailForm from './GetNumberOrEmailForm'
import GetVerificationCodeForm from './GetOTPCodeForm'

import { Link } from '@/navigation'
import { useTranslations } from 'next-intl'
import LogoWithText from '../logo/logoWithText'
import Welcome from '../welcome'
import useParams, { ParamsEnum } from './hooks/useParams'
import SignUp from './SignUp'
import { cn } from '@/lib/utils'
import CreatePasswordForm from '../dashboard/CustomerProfile/component/CreatePasswordForm'

export enum FormType {
    getUserName = 'getUserName',
    getVerificationCode = 'getVerificationCode',
    enterPassword = 'enterPassword',
    getUserNameForgetPassword = 'getUserNameForgetPassword',
    changePassword = 'changePassword',
    captchaCode = 'captchaCode',
    welcome = 'welcome',
    signup = 'signup',
    setPassword = 'setPassword',
    setEmail = 'setEmail',
}

export function AuthModal(className: { className?: string }) {
    const { param } = useParams()
    const translateAuth = useTranslations()
    const [welcome, setWelcome] = useState(false)

    const formType = param(ParamsEnum.formType)

    useEffect(() => {
        if (formType === FormType.welcome) {
            setWelcome(true)
        }
    }, [formType])

    const ShowForm = () => {
        switch (formType as FormType) {
            case FormType.enterPassword:
                return <EnterPasswordForm redirect={false} />
            case FormType.getUserNameForgetPassword:
                return <ForgetPasswordGetUserNameForm />
            case FormType.getVerificationCode:
                return <GetVerificationCodeForm />
            case FormType.changePassword:
                return <ChangePasswordForm />
            case FormType.captchaCode:
                return <CaptchaCode />
            case FormType.setPassword:
                return (
                    <CreatePasswordForm
                        handleClose={() => console.log('hello')}
                    />
                )
            case FormType.signup:
                return <SignUp />
            default:
                return <GetNumberOrEmailForm />
        }
    }

    if (welcome) {
        return <Welcome />
    }

    return (
        <div
            className={cn(
                'flex h-full w-full flex-col justify-between bg-white p-5',
                className
            )}
            style={{
                backgroundImage: `url(${bgImage.src})`,
                objectFit: 'cover',
            }}
        >
            <div className="">
                <LogoWithText className="w-32" />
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
    )
}
