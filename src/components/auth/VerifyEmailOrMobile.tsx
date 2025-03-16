'use client'
import { useMutation } from '@tanstack/react-query'
import { Edit } from 'iconsax-react'

import { verifyEmailOrPhoneAPI } from '@/queries/user/getUserData'
import { useTranslations } from 'next-intl'
import { useEffect, useState, type FC } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import OtpInput from 'react-otp-input'
import CountdownTimer from '../downTimer'
import { Button } from '../ui/button'
import { FormType } from './AuthModal'
import Description from './components/Description'
import useParams, { ParamsEnum } from './hooks/useParams'

export enum InputType {
    VerifyEmail = 'VerifyEmail',
    VerifyPhone = 'VerifyPhone',
}

interface VerifyEmailOrMobileProps {
    inputType: InputType
}

interface IFormInput {
    emailOrPhoneNumber: string
    code: string
}

const VerifyEmailOrMobile: FC<VerifyEmailOrMobileProps> = ({ inputType }) => {
    const [timeLeft, setTimeLeft] = useState<number>(120)

    const t = useTranslations()
    const translateAuth = useTranslations()

    const { param, setParamsFn, clearParams } = useParams()

    const codeTime = param(ParamsEnum.codeTime)
    const emailOrPhoneNumber = param(ParamsEnum.emailOrPhoneNumber)

    const {
        handleSubmit,
        watch,
        setValue,
        setError,
        formState: { errors },
    } = useForm<IFormInput>()

    const { mutate, isPending, isError } = useMutation({
        mutationFn: verifyEmailOrPhoneAPI,
        onSuccess: ({ success, result, snackbar }) => {
            if (success === true && snackbar?.message)
                setParamsFn({ formType: FormType.welcome })
            else {
                setError('code', { message: snackbar?.message })
            }
        },
    })

    useEffect(() => {
        const timerId = setInterval(() => {
            setTimeLeft(() => {
                const currentTime = Math.floor(Date.now())
                const codeTimestamp = parseInt(codeTime ?? '0', 10)

                const differenceInMilliseconds =
                    120 - (currentTime - codeTimestamp) / 1000
                const differenceInSeconds = Math.floor(differenceInMilliseconds)

                return differenceInSeconds > 0 ? differenceInSeconds : 0
            })
        }, 1000)
        return () => clearInterval(timerId)
    }, [])

    const onSubmit: SubmitHandler<IFormInput> = (data) => {
        if (emailOrPhoneNumber)
            mutate({
                code: data.code,
                emailOrPhoneNumber: emailOrPhoneNumber,
            })
    }

    const formatTime = (time: number) => {
        const minutes = Math.floor(time / 60)
        const seconds = time % 60
        return `${minutes}:${seconds < 10 ? `0${seconds}` : seconds}`
    }

    return (
        <form
            // onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col items-start justify-center gap-4"
        >
            <span className="text-3xl font-bold">
                {inputType === InputType.VerifyEmail &&
                    t('Verify-Mobile-Number')}
                {inputType === InputType.VerifyPhone &&
                    t('Verify-Email-Address')}
            </span>
            <Description
                description={
                    <>
                        {t('We-have-sent-you-a-One-Time-Password-(OTP)-to')}
                        <span className="text-primary-600 underline">
                            {emailOrPhoneNumber}
                        </span>
                        {t(
                            'Enter-the-6-digit-code-below-to-verify-and-complete-your-account-setup'
                        )}
                    </>
                }
            />

            <CountdownTimer seconds={120} className="mx-auto" />
            <span
                className="flex cursor-pointer flex-row justify-start gap-1 text-primary-600 underline"
                onClick={() => {
                    setParamsFn({ formType: FormType.getUserName })
                }}
            >
                <Edit size="1.5rem" variant="Outline" />
                {t('change-email-phone')}
            </span>

            <div className="mx-auto w-fit justify-center">
                <div style={{ direction: 'ltr' }}>
                    <OtpInput
                        value={watch('code')}
                        onChange={(code) => setValue('code', code)}
                        shouldAutoFocus
                        numInputs={6}
                        renderSeparator={<span className="w-2"></span>}
                        inputType="number"
                        renderInput={(props, index) => (
                            <input
                                {...props}
                                className={`border border-[#ACC6CD] text-xl text-[#000] placeholder:font-bold placeholder:text-[#3E5D66] focus-within:outline-none ${
                                    isError ? '!border-error !text-error' : ''
                                }`}
                                placeholder="-"
                                onInput={(e) => {
                                    e.currentTarget.style.borderColor =
                                        '#3570DB'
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
                </div>
                {errors.code && (
                    <span className="text-red-500">{errors.code.message}</span>
                )}
            </div>

            <Button
                onClick={handleSubmit(onSubmit)}
                disabled={isPending}
                type="submit"
                className="float-right h-12 w-full rounded-[0.75rem] bg-primary-600 px-3 py-5 text-base font-semibold text-[#fff] lg:h-fit lg:px-7 lg:py-4 lg:text-lg"
            >
                {inputType === InputType.VerifyEmail &&
                    t('Verify-Mobile-Number')}
                {inputType === InputType.VerifyPhone &&
                    t('Verify-Email-Address')}
            </Button>
        </form>
    )
}
export default VerifyEmailOrMobile
