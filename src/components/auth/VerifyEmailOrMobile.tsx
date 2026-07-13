'use client'
import { useMutation } from '@tanstack/react-query'

import { cn } from '@/lib/utils'
import { verifyEmailOrPhoneAPI } from '@/queries/user/getUserData'
import { useTranslations } from 'next-intl'
import { useEffect, type FC } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import OtpInput from 'react-otp-input'
import CountdownTimer from '../downTimer'
import { Button } from '../ui/button'
import { FormType } from './AuthModal'
import Description from './components/Description'
import TitlePage from './components/TitlePage'
import useParams, { ParamsEnum } from './hooks/useParams'
import { useCountdown } from './hooks/useTimeLeft'
import convertToEnglishDigits from '@/lib/convertToEnglishDigits'
import useUserData from '@/queries/user/useUserData'

export enum InputType {
    VerifyEmail = 'EMAIL',
    VerifyPhone = 'PHONE',
}

interface VerifyEmailOrMobileProps {
    inputType: InputType
}

interface IFormInput {
    emailOrPhoneNumber: string
    code: string
}

const VerifyEmailOrMobile: FC<VerifyEmailOrMobileProps> = ({ inputType }) => {
    const t = useTranslations()

    const { param, setParamsFn } = useParams()
    const { userData } = useUserData()

    const ttl = 120 //param(ParamsEnum.ttl)

    const emailOrPhoneNumber = param(ParamsEnum.emailOrPhoneNumber)
    const { secondsLeft } = useCountdown({ seconds: Number(ttl) })
    const {
        handleSubmit,
        watch,
        setValue,
        setError,
        clearErrors,
        formState: { errors },
    } = useForm<IFormInput>()

    // const {
    //     data: sendCodeResult,
    //     isPending: sendingCode,
    //     mutate: sendCode,
    // } = useSendOTP()

    // useEffect(() => {
    //     if (emailOrPhoneNumber) sendCode({ emailOrPhoneNumber })
    // }, [emailOrPhoneNumber])

    const { mutate, isPending, isError } = useMutation({
        mutationFn: verifyEmailOrPhoneAPI,
        onSuccess: ({ success, result, snackbar }) => {
            if (success === true && snackbar?.message)
                setParamsFn({ formType: FormType.welcome })
            else {
                setError('code', {
                    type: 'manual',
                    message: snackbar?.message,
                })
            }
        },
    })

    const onSubmit: SubmitHandler<IFormInput> = (data) => {
        if (emailOrPhoneNumber)
            mutate({
                code: data.code,
                emailOrPhoneNumber: emailOrPhoneNumber,
            })
    }

    // const formatTime = (time: number) => {
    //     const minutes = Math.floor(time / 60)
    //     const seconds = time % 60
    //     return `${minutes}:${seconds < 10 ? `0${seconds}` : seconds}`
    // }

    const code = watch('code')

    useEffect(() => {
        if (code?.length === 6) {
            handleSubmit(onSubmit)()
        }
    }, [code])

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col items-start justify-center gap-4"
        >
            <TitlePage
                title={
                    inputType === InputType.VerifyEmail
                        ? t('Verify-Email-Address')
                        : t('Verify-Mobile-Number')
                }
            />

            <Description
                description={
                    <>
                        {t('We-have-sent-you-a-One-Time-Password-(OTP)-to')}
                        <span
                            dir="ltr"
                            className="cursor-pointer text-primary-600 underline"
                            onClick={() => {
                                if (userData?.phone || userData?.email) return
                                setParamsFn({ formType: FormType.getUserName })
                            }}
                        >
                            {` ${emailOrPhoneNumber} `}
                        </span>
                        {t(
                            'Enter-the-6-digit-code-below-to-verify-and-complete-your-account-setup'
                        )}
                    </>
                }
            />

            <div className="mx-auto w-fit justify-center">
                <div style={{ direction: 'ltr' }}>
                    <OtpInput
                        value={watch('code')}
                        onChange={(code) => {
                            clearErrors('code')
                            setValue('code', code, { shouldValidate: true })
                        }}
                        shouldAutoFocus
                        numInputs={6}
                        renderSeparator={<span className="w-2"></span>}
                        inputType="tel"
                        renderInput={(props, index) => (
                            <input
                                {...props}
                                className={`border border-[#ACC6CD] text-xl text-[#000] placeholder:font-bold placeholder:text-[#3E5D66] focus-within:outline-none ${
                                    errors.code
                                        ? '!border-error !text-error'
                                        : ''
                                }`}
                                placeholder="-"
                                onInput={(e) => {
                                    e.currentTarget.style.borderColor =
                                        '#3C44FF'
                                    e.currentTarget.style.color = '#3C44FF'
                                }}
                                onChange={(e) => {
                                    const value = convertToEnglishDigits(
                                        e.target.value
                                    )
                                    e.target.value = value
                                    props.onChange?.({
                                        ...e,
                                        target: {
                                            ...e.target,
                                            value,
                                        },
                                    })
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

            <CountdownTimer
                timeLeft={secondsLeft}
                seconds={Number(ttl ?? 120)}
                className="mx-auto"
            />

            {
                <span className="mx-auto text-[#6D6D6D]">
                    {t('Didn’t-get-the-code')}
                    <strong
                        className={cn(
                            'font-medium text-[#6D6D6D]',
                            secondsLeft === 0 &&
                                'cursor-pointer text-primary-600'
                        )}
                        onClick={() => {
                            if (secondsLeft === 0)
                                setParamsFn({ formType: FormType.captchaCode })
                        }}
                    >
                        {` ${t('resend')} `}
                    </strong>
                </span>
            }

            <Button
                disabled={code?.length !== 6 || isPending}
                loading={isPending}
                type="submit"
                className="float-right h-10 w-full rounded-[0.75rem] px-3 text-base font-semibold text-[#fff] lg:h-fit lg:px-7 lg:text-lg"
            >
                {inputType === InputType.VerifyEmail
                    ? t('Verify-Email-Address')
                    : t('Verify-Mobile-Number')}
            </Button>
        </form>
    )
}
export default VerifyEmailOrMobile
