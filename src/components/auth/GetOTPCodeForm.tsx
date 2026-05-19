'use client'

import {
    AuthUserNameInputType,
    OTPResponse,
    TypeOfAction,
    UserAgeRangeEnum,
    verifyOTP,
} from '@/queries/auth'

import { login } from '@/redux/auth/authSlice'
import { useAppDispatch } from '@/redux/store'

import { useMutation } from '@tanstack/react-query'
import useLoading from '@/hooks/useLoading'
import { cn } from '@/lib/utils'
import useUserData from '@/queries/user/useUserData'
import { useTranslations } from 'next-intl'
import { FC, useEffect, useRef, useState } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'

import CountdownTimer from '../downTimer'
import { ShowTimeToMinutes } from '../downTimer/ShowTimeToMinutes'
import OtpField from '../form/otpInput'
import useShowModal from '../ShowModalWithRedux/useShowModal'
import { Button } from '../ui/button'

import { FormType } from './AuthModal'
import Description from './components/Description'
import TitlePage from './components/TitlePage'

import useParams, { ParamsEnum } from './hooks/useParams'
import { useCountdown } from './hooks/useTimeLeft'
import { InputType } from './VerifyEmailOrMobile'

import useQueryParamsNoReload from '@/hooks/useQueryParams'

interface GetVerificationCodeFormProps {
    redirect?: boolean
}

interface IFormInput {
    emailOrPhoneNumber: string
    firstName: string
    lastName: string
    birthDate: string
    code: string
    type: TypeOfAction
    ageRange: UserAgeRangeEnum
}

const GetVerificationCodeForm: FC<GetVerificationCodeFormProps> = () => {
    const t = useTranslations()
    const translateAuth = useTranslations()

    const { hideModal } = useShowModal()
    const { setLoading } = useLoading()
    const { userData } = useUserData()

    const dispatch = useAppDispatch()

    const [showMessage, setShowMessage] = useState(false)

    /**
     * جلوگیری از submit چندباره
     */
    const submittedRef = useRef(false)

    const isNetworkErrorRef = useRef(false)

    const { param, clearParams } = useParams()
    const { setParam } = useQueryParamsNoReload()

    const type =
        (param(ParamsEnum.type) as TypeOfAction) ?? TypeOfAction.SIGNUP_V2

    const typeOfUserName = param(ParamsEnum.typeOfUserName)

    const ttl = param(ParamsEnum.ttl)

    const emailOrPhoneNumber = param(ParamsEnum.emailOrPhoneNumber)

    const birthDate = param(ParamsEnum.birthDate) ?? undefined

    const firstName = param(ParamsEnum.firstName) ?? undefined

    const lastName = param(ParamsEnum.lastName) ?? undefined

    const email = param(ParamsEnum.email) ?? undefined

    const ageRange = param(ParamsEnum.ageRange) ?? undefined

    const { secondsLeft } = useCountdown({
        seconds: Number(ttl ?? 120),
    })

    const {
        handleSubmit,
        watch,
        setValue,
        setError,
        clearErrors,
        formState: { errors },
    } = useForm<IFormInput>({
        defaultValues: {
            code: '',
        },
    })

    const code = watch('code')

    useEffect(() => {
        const handleOnline = () => {
            if (!isNetworkErrorRef.current) {
                return
            }

            isNetworkErrorRef.current = false
            submittedRef.current = false
            clearErrors('code')
        }

        window.addEventListener('online', handleOnline)

        return () => window.removeEventListener('online', handleOnline)
    }, [clearErrors])

    const { mutate, isPending } = useMutation({
        mutationFn: verifyOTP,

        onSuccess: ({ success, result, snackbar }) => {
            submittedRef.current = false
            isNetworkErrorRef.current = false

            setLoading(false)

            if (!success) {
                setError('code', {
                    type: 'manual',
                    message: snackbar?.message,
                })

                return
            }

            const { type, inputType, token } = result as OTPResponse

            if (token?.available) {
                setTimeout(() => {
                    dispatch(login(token))

                    clearParams()

                    hideModal()

                    setLoading(false)
                }, 200)

                return
            }

            if (type === TypeOfAction.SIGNUP_V2) {
                if (inputType === AuthUserNameInputType.PHONE) {
                    setParam([
                        {
                            name: 'formType',
                            value: FormType.signupWithEmailField,
                        },
                        {
                            name: 'token',
                            value: token?.accessToken,
                        },
                    ])

                    return
                }

                if (inputType === AuthUserNameInputType.EMAIL) {
                    setParam([
                        {
                            name: 'formType',
                            value: FormType.signupWithMobileField,
                        },
                        {
                            name: 'token',
                            value: token?.accessToken,
                        },
                    ])

                    return
                }
            }

            if (type === TypeOfAction.SIGNUP) {
                if (inputType === AuthUserNameInputType.PHONE) {
                    dispatch(login(token))

                    setParam([
                        {
                            name: 'formType',
                            value: FormType.AddEmailAddress,
                        },
                    ])

                    return
                }
            }
        },

        onError: (err: any) => {
            submittedRef.current = false

            setLoading(false)

            const isNetworkError =
                !navigator.onLine ||
                err?.message?.includes('Failed to fetch') ||
                err?.message?.includes('Load failed')

            if (isNetworkError) {
                isNetworkErrorRef.current = true

                setError('code', {
                    type: 'manual',
                    message: t('internet-connection-problem'),
                })

                return
            }

            isNetworkErrorRef.current = false

            setError('code', {
                type: 'manual',
                message: err?.message || t('message-wrong'),
            })
        },
    })

    const onSubmit: SubmitHandler<IFormInput> = (data) => {
        /**
         * جلوگیری از submit تکراری
         */
        if (submittedRef.current || isPending) {
            return
        }

        /**
         * چک اتصال اینترنت
         */
        if (!navigator.onLine) {
            isNetworkErrorRef.current = true

            setError('code', {
                type: 'manual',
                message: t('internet-connection-problem'),
            })

            return
        }

        isNetworkErrorRef.current = false

        if (!emailOrPhoneNumber) {
            return
        }

        submittedRef.current = true

        setLoading(true)

        mutate({
            code: data.code,
            emailOrPhoneNumber,
            type,
            birthDate,
            lastName,
            firstName,
            email,
            ageRange,
        })
    }

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col items-start justify-center gap-4"
        >
            <div className="flex flex-col justify-start gap-1">
                {typeOfUserName === InputType.VerifyEmail ? (
                    <TitlePage title={translateAuth('Verify-Email-Address')} />
                ) : (
                    <TitlePage title={translateAuth('verify-mobile-number')} />
                )}

                <Description
                    description={
                        <>
                            {t('We-have-sent-you-a-One-Time-Password-(OTP)-to')}

                            <span
                                dir="ltr"
                                className="cursor-pointer text-primary-600 underline"
                                onClick={() => {
                                    if (userData?.phone || userData?.email)
                                        return

                                    setParam([
                                        {
                                            name: 'formType',
                                            value: FormType.getUserName,
                                        },
                                    ])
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
            </div>

            <div className="mx-auto w-full justify-center">
                <OtpField
                    value={code}
                    onChange={(value) => {
                        isNetworkErrorRef.current = false
                        clearErrors('code')

                        /**
                         * فقط عدد
                         */
                        const numericValue = value.replace(/\D/g, '')

                        setValue('code', numericValue)

                        /**
                         * submit خودکار
                         */
                        if (
                            numericValue.length === 6 &&
                            !isPending &&
                            !submittedRef.current
                        ) {
                            handleSubmit(onSubmit)()
                        }
                    }}
                    error={errors?.code?.message}
                />
            </div>

            <CountdownTimer
                timeLeft={secondsLeft}
                seconds={Number(ttl ?? 120)}
                className="mx-auto"
            />

            <span className="mx-auto text-[#6D6D6D]">
                {t('Didn’t-get-the-code')}

                <strong
                    className={cn('cursor-pointer text-primary-600')}
                    onClick={() => {
                        if (secondsLeft === 0) {
                            setShowMessage(false)

                            setParam([
                                {
                                    name: 'formType',
                                    value: FormType.captchaCode,
                                },
                            ])
                        } else {
                            setShowMessage(true)
                        }
                    }}
                >
                    {secondsLeft === 0
                        ? `${t('resend')}`
                        : ` ${t('resend-in')} ${ShowTimeToMinutes(secondsLeft)}`}
                </strong>
            </span>

            <Button
                loading={isPending}
                disabled={code?.length !== 6 || isPending}
                type="submit"
                className="float-right h-10 w-full rounded-[0.75rem] bg-primary-600 px-3 text-base font-semibold text-[#fff] lg:h-fit lg:px-7 lg:text-lg"
            >
                {typeOfUserName === InputType.VerifyEmail
                    ? t('Verify-Email-Address')
                    : t('Verify-Mobile-Number')}
            </Button>

            {showMessage && (
                <span className="mx-auto cursor-pointer text-start text-sm text-grayscale-700">
                    {t(
                        'Your-OTP-code-has-been-sent-If-you-did-receive-it-please-click-onResend-after-the-timer-ends'
                    )}
                </span>
            )}
        </form>
    )
}

export default GetVerificationCodeForm
