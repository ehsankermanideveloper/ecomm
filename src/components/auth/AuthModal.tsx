'use client'

import CaptchaCode from './CaptchaCode'
import ChangePasswordForm from './ChangePasswordForm'
import EnterPasswordForm from './EnterPasswordForm'
import ForgetPasswordGetUserNameForm from './ForgetPasswordGetUserNameForm'
import GetNumberOrEmailForm from './GetNumberOrEmailForm'
import GetVerificationCodeForm from './GetOTPCodeForm'

import { cn } from '@/lib/utils'
import CreatePasswordForm from '../dashboard/CustomerProfile/component/CreatePasswordForm'
import AddEmailAddress from './AddEmailAddress'
import AddPhoneNumber from './AddPhoneNumber'
import AuthMainLayout from './components/AuthMainLayout'
import Congratulations from './Congratulations'
import useParams, { ParamsEnum } from './hooks/useParams'
import SignUp from './SignUp'
import SignupWithEmailField from './SignupWithEmailField'
import SignupWithPhoneField from './SignupWithPhoneField'
import VerifyEmailOrMobile, { InputType } from './VerifyEmailOrMobile'
import VerifyCodeForgotPassword from './VerifyCodeForgotPassword'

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
    const { param, clearParams } = useParams()
    const formType = param(ParamsEnum.formType)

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
                return <AddEmailAddress onClose={onClose} />
            case FormType.AddPhoneNumber:
                return <AddPhoneNumber onClose={onClose} />
            case FormType.setPassword:
                return <CreatePasswordForm handleClose={onClose} />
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
                    return <ChangePasswordForm />
                    // return <CaptchaCode />
                    // return <AddEmailAddress onClose={onClose} />
                    // return <AddPhoneNumber onClose={onClose} />
                    // return <CreatePasswordForm handleClose={onClose} />
                    // return <SignUp />
                    // return <SignupWithEmailField />
                    // return <SignupWithPhoneField />
                    // return <Congratulations />
                    // return <VerifyEmailOrMobile inputType={InputType.VerifyPhone} />
                    // return <VerifyEmailOrMobile inputType={InputType.VerifyEmail} />
                    // return <VerifyCodeForgotPassword />
        }
    }

    return (
        <AuthMainLayout className={cn('', className)} onClose={onClose}>
            <ShowForm />
        </AuthMainLayout>
    )
}
