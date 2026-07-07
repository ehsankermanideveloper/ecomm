'use client'

import CaptchaCode from './CaptchaCode'
import ChangePasswordForm from './ChangePasswordForm'
import EnterPasswordForm from './EnterPasswordForm'
import ForgetPasswordGetUserNameForm from './ForgetPasswordGetUserNameForm'
import GetNumberOrEmailForm from './GetNumberOrEmailForm'
import GetVerificationCodeForm from './GetOTPCodeForm'

import { cn } from '@/lib/utils'
import CreatePasswordForm from '../../app/[locale]/dashboard/profile/_components/CreatePasswordForm'
import AddEmailAddress from './AddEmailAddress'
import AddPhoneNumber from './AddPhoneNumber'
import AuthMainLayout from './components/AuthMainLayout'
import {
    SignupPasswordProvider,
    useSignupPassword,
} from './components/SignupPasswordContext'
import Congratulations from './Congratulations'
import useParams, { ParamsEnum } from './hooks/useParams'
import SignUp from './SignUp'
import SignupWithEmailField from './SignupWithEmailField'
import SignupWithPhoneField from './SignupWithPhoneField'
import VerifyCodeForgotPassword from './VerifyCodeForgotPassword'
import VerifyEmailOrMobile, { InputType } from './VerifyEmailOrMobile'

export enum FormType {
    getUserName = 'getUserName',
    getVerificationCode = 'getVerificationCode',
    enterPassword = 'enterPassword',
    getUserNameForgetPassword = 'getUserNameForgetPassword',
    changePassword = 'changePassword',
    captchaCode = 'captchaCode',
    welcome = 'welcome',
    signup = 'signup',
    signupWithEmailField = 'signupWithEmailField',
    signupWithMobileField = 'signupWithMobileField',
    setPassword = 'setPassword',
    AddEmailAddress = 'AddEmailAddress',
    AddPhoneNumber = 'AddPhoneNumber',
    verifyEmail = 'verifyEmail',
    verifyMobile = 'verifyMobile',
    verifyUserForChangePassword = 'verifyUserForChangePassword',
}

export function AuthModal({
    className,
    onClose = () => {},
}: {
    className?: string
    onClose?: () => void
}) {
    return (
        <SignupPasswordProvider>
            <AuthModalContent  className={className} onClose={onClose} />
        </SignupPasswordProvider>
    )
}

function AuthModalContent({
    className,
    onClose,
}: {
    className?: string
    onClose: () => void
}) {
    const { clearPassword } = useSignupPassword()
    const { param } = useParams()
    const formType = param(ParamsEnum.formType)
    const handleClose = () => {
        clearPassword()
        onClose()
    }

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
            case FormType.AddEmailAddress:
                return <AddEmailAddress onClose={handleClose} />
            case FormType.AddPhoneNumber:
                return <AddPhoneNumber onClose={handleClose} />
            case FormType.setPassword:
                return <CreatePasswordForm handleClose={handleClose} />
            case FormType.signup:
                return <SignUp />
            case FormType.signupWithEmailField:
                return <SignupWithEmailField />
            case FormType.signupWithMobileField:
                return <SignupWithPhoneField />
            case FormType.welcome:
                return <Congratulations />
            case FormType.verifyMobile:
                return <VerifyEmailOrMobile inputType={InputType.VerifyPhone} />
            case FormType.verifyEmail:
                return <VerifyEmailOrMobile inputType={InputType.VerifyEmail} />
            case FormType.verifyUserForChangePassword:
                return <VerifyCodeForgotPassword />
            default:
                return <GetNumberOrEmailForm />
        }
    }

    return (
        <AuthMainLayout className={cn('', className)} onClose={handleClose}>
            <ShowForm />
        </AuthMainLayout>
    )
}
