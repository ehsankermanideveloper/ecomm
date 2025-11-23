'use client'
import { AuthUserNameInputType, TypeOfAction, verifyOTP } from '@/queries/auth'
import { login } from '@/redux/auth/authSlice'
import { useAppDispatch } from '@/redux/store'
import { useMutation } from '@tanstack/react-query'

import { cn } from '@/lib/utils'
import { useTranslations } from 'next-intl'
import { useEffect, useState, type FC } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import OtpInput from 'react-otp-input'
import CountdownTimer from '../downTimer'
import { Button } from '../ui/button'
import { FormType } from './AuthModal'
import Description from './components/Description'
import TitlePage from './components/TitlePage'
import useParams, { ParamsEnum } from './hooks/useParams'
import { useCountdown } from './hooks/useTimeLeft'
import { InputType } from './VerifyEmailOrMobile'
import useShowModal from '../ShowModalWithRedux/useShowModal'
import useLoading from '@/hooks/useLoading'
import convertToEnglishDigits from '@/lib/convertToEnglishDigits'
import { ShowTimeToMinutes } from '../downTimer/ShowTimeToMinutes'
import useUserData from '@/queries/user/useUserData'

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
}

const GetVerificationCodeForm: FC<GetVerificationCodeFormProps> = ({
    redirect = true,
}) => {
    const t = useTranslations()
    const translateAuth = useTranslations()
    const { hideModal } = useShowModal()
    const { setLoading } = useLoading()
    const [showMessage, setShowMessage] = useState(false)
    const { userData } = useUserData()

    const dispatch = useAppDispatch()

    const { param, setParamsFn, clearParams } = useParams()
    const type =
        (param(ParamsEnum.type) as TypeOfAction) ?? TypeOfAction.SIGNUP_V2
    const typeOfUserName = param(ParamsEnum.typeOfUserName)

    const ttl = param(ParamsEnum.ttl)
    const emailOrPhoneNumber = param(ParamsEnum.emailOrPhoneNumber)
    const birthDate = param(ParamsEnum.birthDate) ?? undefined
    const firstName = param(ParamsEnum.firstName) ?? undefined
    const lastName = param(ParamsEnum.lastName) ?? undefined

    const { secondsLeft } = useCountdown({ seconds: Number(ttl ?? 120) })

    const {
        handleSubmit,
        watch,
        setValue,
        setError,
        clearErrors,
        formState: { errors },
    } = useForm<IFormInput>()

    const { mutate, isError, isPending } = useMutation({
        mutationFn: verifyOTP,
        onSuccess: ({ success, result, snackbar }) => {
            if (success === false) {
                setError('code', {
                    type: 'manual',
                    message: snackbar?.message,
                })
                setLoading(false)
                return
            }
            if (result?.token?.available === true) {
                setTimeout(() => {
                    dispatch(login(result?.token)).finally(() => {
                        clearParams()
                        hideModal()
                        setLoading(false)
                    })
                    hideModal()
                }, 200)
            } else if (
                result?.token?.available === false &&
                result?.inputType === AuthUserNameInputType.PHONE &&
                result?.type === TypeOfAction.SIGNUP_V2
            ) {
                setParamsFn({
                    formType: FormType.signupWithEmailField,
                    token: result?.token.accessToken,
                })
                setLoading(false)
            } else if (
                result?.token?.available === false &&
                result?.inputType === AuthUserNameInputType.EMAIL &&
                result?.type === TypeOfAction.SIGNUP_V2
            ) {
                setLoading(false)
                setParamsFn({
                    formType: FormType.signupWithMobileField,
                    token: result?.token.accessToken,
                })
            } else if (
                result?.token &&
                result.type === TypeOfAction.SIGNUP &&
                result?.inputType === AuthUserNameInputType.PHONE
            ) {
                setTimeout(() => {
                    dispatch(login(result?.token))
                        .then(() =>
                            setParamsFn({
                                formType: FormType.AddEmailAddress,
                            })
                        )
                        .finally(() => setLoading(false))
                }, 200)
            } else if (result?.token && type === TypeOfAction.SIGNIN) {
                setLoading(false)
            }
        },
        onError: (err: any) => {
            setLoading(false)
            setError('code', {
                type: 'manual',
                message: err.message,
            })
        },
    })

    const onSubmit: SubmitHandler<IFormInput> = (data) => {
        if (emailOrPhoneNumber) {
            setLoading(true)
            mutate({
                code: data.code,
                emailOrPhoneNumber: emailOrPhoneNumber,
                type,
                birthDate,
                lastName,
                firstName,
            })
        }
    }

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
                                    setParamsFn({
                                        formType: FormType.getUserName,
                                    })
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

            <div className="mx-auto w-fit justify-center">
                <div style={{ direction: 'ltr' }}>
                    <OtpInput
                        value={watch('code')}
                        onChange={(code) => {
                            clearErrors('code')
                            setValue('code', code)
                        }}
                        shouldAutoFocus
                        numInputs={6}
                        renderSeparator={<span className="w-2"></span>}
                        inputType="tel"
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
                        className={cn('cursor-pointer text-primary-600')}
                        onClick={() => {
                            if (secondsLeft === 0) {
                                setShowMessage(false)
                                setParamsFn({ formType: FormType.captchaCode })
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
            }

            <Button
                loading={isPending}
                disabled={code?.length !== 6}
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
