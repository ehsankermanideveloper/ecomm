'use client'

import useQueryParams from '@/hooks/useQueryParams'
import { useEffect, useState } from 'react'
import CaptchaCode from './CaptchaCode'
import ChangePasswordForm from './ChangePasswordForm'
import EnterPasswordForm from './EnterPasswordForm'
import ForgetPasswordGetUserNameForm from './ForgetPasswordGetUserNameForm'
import GetNumberOrEmailForm from './GetNumberOrEmailForm'
import GetVerificationCodeForm from './GetOTPCodeForm'

import { Link } from '@/navigation'
import { useTranslations } from 'next-intl'
import LogoWithText from '../logo/logoWithText'
import Modal2 from '../modals/modal2'
import Welcome from '../welcome'

export enum FormType {
    getUserName = 'getUserName',
    getVerificationCode = 'getVerificationCode',
    enterPassword = 'enterPassword',
    getUserNameForgetPassword = 'getUserNameForgetPassword',
    changePassword = 'changePassword',
    captchaCode = 'captchaCode',
    welcome = 'welcome',
}

export function AuthModal() {
    const { param } = useQueryParams()
    const translateAuth = useTranslations('auth')
    const [welcome, setWelcome] = useState(false)

    const formType = param('form')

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
            default:
                return <GetNumberOrEmailForm />
        }
    }

    if (welcome) {
        return <Welcome />
    }

    return (
        <div className="flex h-full w-full flex-col justify-between bg-white p-5">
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
    )
}

type IsAuthType = {
    open?: boolean
    onClose?: () => void
}

export default function IsAuth({ open, onClose }: IsAuthType) {
    return (
        <Modal2
            open={open}
            trigger=""
            component={AuthModal}
            modalName=""
            className="h-[80vh] max-w-md p-0"
            onClose={onClose}
        />
    )
}
