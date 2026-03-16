'use client'

import { Button } from '@/components/ui/button'
import useUserData from '@/queries/user/useUserData'
import { useEffect, useState } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import OtpInput from 'react-otp-input'
import CircularTimer from '../CircularTimer'
import { useTranslations } from 'next-intl'
import type { FC } from 'react'

interface VerifyCurrentPhoneOTPProps {
    ttl: number
    onVerify: (code: string) => void
    isLoading: boolean
    onResend: () => void
    handleClose?: () => void
}

interface IFormInput {
    code: string
}

const VerifyCurrentPhoneOTP: FC<VerifyCurrentPhoneOTPProps> = ({
    ttl,
    onVerify,
    isLoading,
    onResend,
    handleClose,
}) => {
    const t = useTranslations()
    const { user } = useUserData()
    const [otp, setOtp] = useState<string | null>('')
    const [timeLeft, setTimeLeft] = useState<number>(ttl)
    const [isResendEnabled, setIsResendEnabled] = useState<boolean>(false)

    const {
        handleSubmit,
        setValue,
        setError,
        clearErrors,
        formState: { errors },
    } = useForm<IFormInput>()

    useEffect(() => {
        setTimeLeft(ttl)
    }, [ttl])

    useEffect(() => {
        const timerId = setInterval(() => {
            setTimeLeft((prevTime) => {
                if (prevTime <= 1) {
                    setIsResendEnabled(true)
                    return 0
                }
                return prevTime - 1
            })
        }, 1000)
        return () => clearInterval(timerId)
    }, [])

    useEffect(() => {
        if (otp && otp.length === 6) {
            setValue('code', otp)
            clearErrors('code')
        }
    }, [otp, setValue, clearErrors])

    const onSubmit: SubmitHandler<IFormInput> = (data) => {
        if (data.code.length === 6) {
            onVerify(data.code)
        }
    }

    const formatTime = (time: number) => {
        const minutes = Math.floor(time / 60)
        const seconds = time % 60
        return `${minutes}:${seconds < 10 ? `0${seconds}` : seconds}`
    }

    const handleResend = () => {
        if (isResendEnabled) {
            setOtp('')
            setTimeLeft(ttl)
            setIsResendEnabled(false)
            onResend()
        }
    }

    const currentPhone = user?.user?.phone || ''

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex w-full flex-col gap-6 max-md:h-full md:max-w-md"
        >
            <div className="flex flex-col items-center gap-2 text-center">
                <h3 className="text-lg font-semibold text-grayscale-950">
                    {t('verify-current-phone')}
                </h3>
                <p className="text-sm text-grayscale-700">
                    {t.rich('enter-code-sent-to', {
                        phone: () => (
                            <span className="text-primary-500" dir="ltr">
                                {currentPhone}
                            </span>
                        ),
                    })}
                </p>
            </div>

            <div className="mx-auto" dir="ltr">
                <OtpInput
                    value={otp || ''}
                    onChange={setOtp}
                    shouldAutoFocus
                    numInputs={6}
                    renderSeparator={<span className="w-2"></span>}
                    inputType="tel"
                    renderInput={(props) => (
                        <input
                            {...props}
                            className={`border border-[#ACC6CD] text-xl text-[#000] placeholder:font-bold placeholder:text-[#3E5D66] focus-within:outline-none ${
                                otp?.length === 6
                                    ? errors.code
                                        ? '!border-error !text-error'
                                        : ''
                                    : ''
                            }`}
                            placeholder="-"
                            onInput={(e) => {
                                e.currentTarget.style.borderColor = '#3570DB'
                                e.currentTarget.style.color = '#3570DB'
                            }}
                        />
                    )}
                    inputStyle={{
                        direction: 'ltr',
                        width: 48,
                        height: 48,
                        borderRadius: 12,
                        fontSize: 20,
                    }}
                />
                {errors.code && (
                    <span className="mt-2 block text-center text-red-500">
                        {errors.code.message}
                    </span>
                )}
            </div>

            <div className="mx-auto py-2">
                <CircularTimer
                    size={80}
                    initialSeconds={ttl}
                    strokeWidth={2}
                    onChange={(count) => {
                        if (count === 0) setIsResendEnabled(true)
                    }}
                />
            </div>

            <div className="mx-auto text-[#6D6D6D]">
                {t('Didnt-get-the-code')}
                <button
                    type="button"
                    onClick={handleResend}
                    disabled={!isResendEnabled}
                >
                    <strong
                        className={`font-medium ${
                            isResendEnabled
                                ? 'cursor-pointer text-primary-600'
                                : 'text-gray-400'
                        }`}
                    >
                        {t('resend')} {isLoading ? '...' : ''}
                    </strong>
                </button>
            </div>

            <div className="flex flex-col gap-3">
                <Button
                    type="submit"
                    variant="default"
                    className="w-full rounded-xl"
                    disabled={otp?.length !== 6 || isLoading}
                >
                    {t('verify')}
                </Button>

                <Button
                    type="button"
                    variant="secondary"
                    className="w-full rounded-xl"
                    onClick={handleClose}
                >
                    {t('cancel')}
                </Button>
            </div>
        </form>
    )
}

export default VerifyCurrentPhoneOTP
