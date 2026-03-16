'use client'

import {
    sendCodeToCurrentPhone,
    verifyCurrentPhone,
    sendCodeToNewPhone,
    verifyNewPhone,
} from '@/queries/user/getUserData'
import type { FC } from 'react'
import { useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { toast } from 'react-toastify'
import ConfirmCurrentPhone from './ConfirmCurrentPhone'
import VerifyCurrentPhoneOTP from './VerifyCurrentPhoneOTP'
import CaptchaForm from './captchaForm'
import GetPhoneNumberForm from './GetPhoneNumberForm'
import VerifyNewPhoneOTP from './VerifyNewPhoneOTP'
import useUserData from '@/queries/user/useUserData'

// Step types for the modal flow
export enum PhoneChangeStep {
    confirmCurrent = 'confirmCurrent',
    verifyCurrentOTP = 'verifyCurrentOTP',
    captcha = 'captcha',
    newPhoneNumber = 'newPhoneNumber',
    verifyNewOTP = 'verifyNewOTP',
}

interface EditPhoneNumberProps {
    handleClose?: () => void
}

const EditPhoneNumber: FC<EditPhoneNumberProps> = ({ handleClose }) => {
    const { refetch: refetchUserData } = useUserData()
    const [currentStep, setCurrentStep] = useState<PhoneChangeStep>(
        PhoneChangeStep.confirmCurrent
    )
    const [verificationToken, setVerificationToken] = useState<string>('')
    const [currentPhoneTTL, setCurrentPhoneTTL] = useState<number>(120)
    const [newPhoneTTL, setNewPhoneTTL] = useState<number>(120)
    const [newPhoneNumber, setNewPhoneNumber] = useState<string>('')

    // Step 1: Send code to current phone
    const sendCodeToCurrent = useMutation({
        mutationFn: async () => {
            const response = await sendCodeToCurrentPhone()
            return response as unknown as {
                success: boolean
                snackbar?: { message: string }
                result?: { ttl: number }
            }
        },
        onSuccess: (data) => {
            if (data?.success) {
                setCurrentPhoneTTL(data?.result?.ttl || 120)
                setCurrentStep(PhoneChangeStep.verifyCurrentOTP)
            } else {
                toast.error(data?.snackbar?.message || 'Failed to send code')
            }
        },
        onError: () => {
            toast.error('Something went wrong!')
        },
    })

    // Step 2: Verify current phone OTP
    const verifyCurrentPhoneOTP = useMutation({
        mutationFn: async (data: { code: string }) => {
            const response = await verifyCurrentPhone(data)
            return response as unknown as {
                success: boolean
                snackbar?: { message: string }
                result?: { token: string }
            }
        },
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
                toast.error(data?.snackbar?.message || 'Verification failed')
            }
        },
        onError: () => {
            toast.error('Something went wrong!')
            setCurrentStep(PhoneChangeStep.captcha)
        },
    })

    // Step 4: Send code to new phone
    const sendCodeToNew = useMutation({
        mutationFn: async ({
            phone,
            token,
        }: {
            phone: string
            token: string
        }) => {
            const response = await sendCodeToNewPhone({ phone, token })
            return response as unknown as {
                success: boolean
                snackbar?: { message: string }
                result?: { ttl: number }
            }
        },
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
    })

    // Step 5: Verify new phone OTP
    const verifyNewPhoneOTP = useMutation({
        mutationFn: async ({
            code,
            token,
        }: {
            code: string
            token: string
        }) => {
            const response = await verifyNewPhone({ code, token })
            return response as unknown as {
                success: boolean
                snackbar?: { message: string }
            }
        },
        onSuccess: (data) => {
            if (data?.success) {
                toast.success(
                    data?.snackbar?.message ||
                        'Phone number updated successfully'
                )
                refetchUserData()
                handleClose?.()
            } else {
                toast.error(data?.snackbar?.message || 'Verification failed')
            }
        },
        onError: () => {
            toast.error('Something went wrong!')
        },
    })

    // Handle captcha success - go back to verify current phone
    const handleCaptchaSuccess = () => {
        setCurrentStep(PhoneChangeStep.verifyCurrentOTP)
    }

    // Handle new phone submission
    const handleNewPhoneSubmit = (phone: string) => {
        setNewPhoneNumber(phone)
        sendCodeToNew.mutate({ phone, token: verificationToken })
    }

    // Render current step
    switch (currentStep) {
        case PhoneChangeStep.confirmCurrent:
            return (
                <ConfirmCurrentPhone
                    onConfirm={() => sendCodeToCurrent.mutate()}
                    isLoading={sendCodeToCurrent.isPending}
                    handleClose={handleClose}
                />
            )

        case PhoneChangeStep.verifyCurrentOTP:
            return (
                <VerifyCurrentPhoneOTP
                    ttl={currentPhoneTTL}
                    onVerify={(code: string) =>
                        verifyCurrentPhoneOTP.mutate({ code })
                    }
                    isLoading={verifyCurrentPhoneOTP.isPending}
                    onResend={() => sendCodeToCurrent.mutate()}
                    handleClose={handleClose}
                />
            )

        case PhoneChangeStep.captcha:
            return (
                <CaptchaForm
                    onSuccess={handleCaptchaSuccess}
                    handleClose={handleClose}
                />
            )

        case PhoneChangeStep.newPhoneNumber:
            return (
                <GetPhoneNumberForm
                    onSubmit={handleNewPhoneSubmit}
                    isLoading={sendCodeToNew.isPending}
                    handleClose={handleClose}
                />
            )

        case PhoneChangeStep.verifyNewOTP:
            return (
                <VerifyNewPhoneOTP
                    ttl={newPhoneTTL}
                    onVerify={(code: string) =>
                        verifyNewPhoneOTP.mutate({
                            code,
                            token: verificationToken,
                        })
                    }
                    isLoading={verifyNewPhoneOTP.isPending}
                    onResend={() =>
                        newPhoneNumber &&
                        sendCodeToNew.mutate({
                            phone: newPhoneNumber,
                            token: verificationToken,
                        })
                    }
                    handleClose={handleClose}
                    phone={newPhoneNumber}
                />
            )

        default:
            return null
    }
}

export default EditPhoneNumber
