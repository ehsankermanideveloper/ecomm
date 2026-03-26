'use client'

import useUserData from '@/queries/user/useUserData'
import type { FC } from 'react'
import { useState } from 'react'
import { toast } from 'react-toastify'
import { useUserProfile, VerifyNewPhoneParams } from '../../_queries'
import CaptchaForm from './captchaForm'
import ConfirmCurrentPhone from './ConfirmCurrentPhone'
import GetPhoneNumberForm from './GetPhoneNumberForm'
import type { ContactType } from './types'
import VerifyCurrentPhoneOTP from './VerifyCurrentPhoneOTP'
import VerifyNewPhoneOTP from './VerifyNewPhoneOTP'

// Step types for the modal flow
export enum PhoneChangeStep {
    confirmCurrent = 'confirmCurrent',
    verifyCurrentOTP = 'verifyCurrentOTP',
    captcha = 'captcha',
    newPhoneNumber = 'newPhoneNumber',
    verifyNewOTP = 'verifyNewOTP',
}

export type { ContactType } from './types'

interface EditPhoneNumberProps {
    handleClose?: () => void
    /** 'phone' for phone number edit, 'email' for email edit. Default: 'phone' */
    mode?: ContactType
}

const EditPhoneNumber: FC<EditPhoneNumberProps> = ({
    handleClose,
    mode = 'phone',
}) => {
    const { refetch: refetchUserData } = useUserData()
    const [currentStep, setCurrentStep] = useState<PhoneChangeStep>(
        PhoneChangeStep.confirmCurrent
    )
    const [verificationToken, setVerificationToken] = useState<string>('')
    const [currentPhoneTTL, setCurrentPhoneTTL] = useState<number>(120)
    const [newPhoneTTL, setNewPhoneTTL] = useState<number>(120)
    const [newContactValue, setNewContactValue] = useState<string>('')

    const { user } = useUserData()
    const emailOrPhoneNumber = (
        mode === 'email' ? user?.user?.email : user?.user?.phone
    ) as string

    const {
        sendCodeToCurrent,
        verifyCurrentPhoneOTP,
        sendCodeToNew,
        verifyNewPhoneOTP,
    } = useUserProfile()

    // Step 1: Send code to current phone
    const handleSendCode = () => {
        sendCodeToCurrent.mutateAsync(
            { emailOrPhoneNumber },
            {
                onSuccess: (data) => {
                    if (data?.success) {
                        setCurrentPhoneTTL(data?.result?.ttl || 120)
                        setCurrentStep(PhoneChangeStep.verifyCurrentOTP)
                    } else {
                        toast.error(
                            data?.snackbar?.message || 'Failed to send code'
                        )
                        if (data?.error?.message === 'Captcha is Required') {
                            setCurrentStep(PhoneChangeStep.captcha)
                        }
                    }
                },
                onError: () => {
                    toast.error('Something went wrong!')
                },
            }
        )
    }

    // Step 2: Verify current phone OTP
    const handleVerifyCurrent = (code: string) => {
        verifyCurrentPhoneOTP.mutateAsync(
            { emailOrPhoneNumber, code },
            {
                onSuccess: (data) => {
                    if (data?.success) {
                        setVerificationToken(data?.result?.token || '')
                        setCurrentStep(PhoneChangeStep.newPhoneNumber)
                    } else {
                        // If verification fails, show captcha
                        if (
                            data?.snackbar?.message?.includes('wrong') ||
                            data?.snackbar?.message?.includes('incorrect')
                        ) {
                            setCurrentStep(PhoneChangeStep.captcha)
                        }
                        toast.error(
                            data?.snackbar?.message || 'Verification failed'
                        )
                    }
                },
                onError: () => {
                    toast.error('Something went wrong!')
                    setCurrentStep(PhoneChangeStep.captcha)
                },
            }
        )
    }

    // Step 4: Send code to new phone
    const handleSendCodeToNew = (emailOrPhoneNumber: string) => {
        sendCodeToNew.mutateAsync(
            {
                emailOrPhoneNumber,
                token: verifyCurrentPhoneOTP.data?.result?.token as string,
            },
            {
                onSuccess: (data) => {
                    if (data?.success) {
                        setNewPhoneTTL(data?.result?.ttl || 120)
                        setCurrentStep(PhoneChangeStep.verifyNewOTP)
                    } else {
                        toast.error(
                            data?.snackbar?.message ||
                                'Failed to send code to new phone'
                        )
                    }
                },
                onError: () => {
                    toast.error('Something went wrong!')
                },
            }
        )
    }

    // Step 5: Verify new contact OTP
    const handleVerifyNewContactOTP = ({
        emailOrPhoneNumber,
        code,
    }: VerifyNewPhoneParams) => {
        verifyNewPhoneOTP.mutateAsync(
            {
                emailOrPhoneNumber,
                code,
                token: verifyCurrentPhoneOTP.data?.result?.token as string,
            },
            {
                onSuccess: (data) => {
                    if (data?.success) {
                        toast.success(
                            data?.snackbar?.message ||
                                (mode === 'email'
                                    ? 'Email updated successfully'
                                    : 'Phone number updated successfully')
                        )
                        refetchUserData()
                        handleClose?.()
                    } else {
                        toast.error(
                            data?.snackbar?.message || 'Verification failed'
                        )
                    }
                },
                onError: () => {
                    toast.error('Something went wrong!')
                },
            }
        )
    }

    // Handle captcha success – OTP sent to current phone, go to verify step
    const handleCaptchaSuccess = (ttl?: number) => {
        if (ttl != null) setCurrentPhoneTTL(ttl)
        setCurrentStep(PhoneChangeStep.verifyCurrentOTP)
    }

    // Handle new contact submission – must use mutation callbacks to advance step
    const handleNewContactSubmit = (emailOrPhoneNumber: string) => {
        setNewContactValue(emailOrPhoneNumber)
        sendCodeToNew.mutateAsync(
            {
                emailOrPhoneNumber,
                token: verifyCurrentPhoneOTP.data?.result?.token as string,
            },
            {
                onSuccess: (data) => {
                    if (data?.success) {
                        setNewPhoneTTL(data?.result?.ttl ?? 120)
                        setCurrentStep(PhoneChangeStep.verifyNewOTP)
                    } else {
                        toast.error(
                            data?.snackbar?.message ??
                                'Failed to send code to new phone'
                        )
                    }
                },
                onError: () => {
                    toast.error('Something went wrong!')
                },
            }
        )
    }

    // Render current step
    switch (currentStep) {
        case PhoneChangeStep.confirmCurrent:
            return (
                <ConfirmCurrentPhone
                    contactType={mode}
                    onConfirm={handleSendCode}
                    isLoading={sendCodeToCurrent.isPending}
                    handleClose={handleClose}
                />
            )

        case PhoneChangeStep.verifyCurrentOTP:
            return (
                <VerifyCurrentPhoneOTP
                    contactType={mode}
                    ttl={currentPhoneTTL}
                    onVerify={(code: string) => handleVerifyCurrent(code)}
                    isLoading={verifyCurrentPhoneOTP.isPending}
                    onResend={handleSendCode}
                    handleClose={handleClose}
                />
            )

        case PhoneChangeStep.captcha:
            return (
                <CaptchaForm
                    emailOrPhoneNumber={emailOrPhoneNumber}
                    onSuccess={handleCaptchaSuccess}
                    handleClose={handleClose}
                    contactType={mode}
                />
            )

        case PhoneChangeStep.newPhoneNumber:
            return (
                <GetPhoneNumberForm
                    contactType={mode}
                    onSubmit={handleNewContactSubmit}
                    isLoading={sendCodeToNew.isPending}
                    handleClose={handleClose}
                />
            )

        case PhoneChangeStep.verifyNewOTP:
            return (
                <VerifyNewPhoneOTP
                    contactType={mode}
                    ttl={newPhoneTTL}
                    onVerify={(code: string) =>
                        handleVerifyNewContactOTP({
                            emailOrPhoneNumber: newContactValue,
                            code,
                            token: verifyCurrentPhoneOTP.data?.result
                                ?.token as string,
                        })
                    }
                    isLoading={verifyNewPhoneOTP.isPending}
                    onResend={() =>
                        newContactValue && handleSendCodeToNew(newContactValue)
                    }
                    handleClose={handleClose}
                    phone={newContactValue}
                />
            )

        default:
            return null
    }
}

export default EditPhoneNumber
