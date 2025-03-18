'use client'
import { AuthUserNameInputType, TypeOfAction, verifyOTP } from '@/queries/auth'
import { login } from '@/redux/auth/authSlice'
import { useAppDispatch } from '@/redux/store'
import { useMutation } from '@tanstack/react-query'

import { usePathname, useRouter } from '@/navigation'
import { useTranslations } from 'next-intl'
import { useEffect, useState, type FC } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import OtpInput from 'react-otp-input'
import CountdownTimer from '../downTimer'
import useShowModal from '../ShowModalWithRedux/useShowModal'
import { Button } from '../ui/button'
import { FormType } from './AuthModal'
import Description from './components/Description'
import TitlePage from './components/TitlePage'
import useParams, { ParamsEnum } from './hooks/useParams'
import { cn } from '@/lib/utils'
import { InputType } from './VerifyEmailOrMobile'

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
    const [timeLeft, setTimeLeft] = useState<number>(120)

    const t = useTranslations()
    const translateAuth = useTranslations()
    const pathname = usePathname()
    const { setModal } = useShowModal()
    const dispatch = useAppDispatch()

    const { param, setParamsFn, clearParams } = useParams()
    const type =
        (param(ParamsEnum.type) as TypeOfAction) ?? TypeOfAction.SIGNUP_V2
    const typeOfUserName = param(ParamsEnum.typeOfUserName)
    const backUrl = param(ParamsEnum.backUrl)
    const router = useRouter()
    const codeTime = param(ParamsEnum.codeTime)
    const emailOrPhoneNumber = param(ParamsEnum.emailOrPhoneNumber)
    const birthDate = param(ParamsEnum.birthDate) ?? undefined
    const firstName = param(ParamsEnum.firstName) ?? undefined
    const lastName = param(ParamsEnum.lastName) ?? undefined

    const {
        handleSubmit,
        watch,
        setValue,
        setError,
        register,
        clearErrors,
        formState: { errors },
    } = useForm<IFormInput>()

    const { mutate, isError, isSuccess, data, error, isPending } = useMutation({
        mutationFn: verifyOTP,
        onSuccess: ({ success, result, snackbar }) => {
            if (success === false) {
                setError('code', {
                    type: 'manual',
                    message: snackbar?.message,
                })
                return
            }
            if (result?.token?.available === true) {
                dispatch(login(result.token)).then(async () => {
                    setParamsFn({ formType: FormType.welcome })
                    clearParams()
                    if (redirect) {
                        // @ts-expect-error
                        router.push(`/${backUrl ?? '/'}`)
                    } else {
                        router.replace(pathname)
                    }
                })
            } else if (
                result?.token?.available === false &&
                result?.inputType === AuthUserNameInputType.PHONE &&
                result?.type === TypeOfAction.SIGNUP_V2
            ) {
                setParamsFn({
                    formType: FormType.signupWithEmailField,
                    token: result?.token.accessToken,
                })
            } else if (
                result?.token?.available === false &&
                result?.inputType === AuthUserNameInputType.EMAIL &&
                result?.type === TypeOfAction.SIGNUP_V2
            ) {
                setParamsFn({
                    formType: FormType.signupWithMobileField,
                    token: result?.token.accessToken,
                })
            } else if (
                result?.token &&
                result.type === TypeOfAction.SIGNUP &&
                result?.inputType === AuthUserNameInputType.PHONE
            ) {
                dispatch(login(result.token)).then(() =>
                    setParamsFn({
                        formType: FormType.AddEmailAddress,
                    })
                )
            } else if (result?.token && type === TypeOfAction.SIGNIN) {
            }
        },
        onError: (err: any) => {
            setError('code', {
                type: 'manual',
                message: err.message,
            })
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
                type,
                birthDate,
                lastName,
                firstName,
            })
    }

    const code = watch('code')

    useEffect(() => {
        if (code?.length === 6) {
            handleSubmit(onSubmit)()
        }
    }, [code])

    const formatTime = (time: number) => {
        const minutes = Math.floor(time / 60)
        const seconds = time % 60
        return `${minutes}:${seconds < 10 ? `0${seconds}` : seconds}`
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
                            <span className="m-1 text-primary-600 underline">
                                {emailOrPhoneNumber}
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

            <CountdownTimer
                timeLeft={timeLeft}
                seconds={120}
                className="mx-auto"
            />

            {
                <span className="mx-auto text-[#6D6D6D]">
                    {t('Didn’t-get-the-code')}
                    <strong
                        className={cn(
                            'font-medium text-primary-600',
                            timeLeft === 0 && 'cursor-pointer'
                        )}
                        onClick={() =>
                            setParamsFn({ formType: FormType.captchaCode })
                        }
                    >
                        {timeLeft === 0
                            ? ` ${t('resend')} `
                            : ` ${t('resend-in')} ${timeLeft} `}
                    </strong>
                </span>
            }

            <Button
                loading={isPending}
                disabled={isPending}
                type="submit"
                className="float-right h-12 w-full rounded-[0.75rem] bg-primary-600 px-3 py-5 text-base font-semibold text-[#fff] lg:h-fit lg:px-7 lg:py-4 lg:text-lg"
            >
                {typeOfUserName === InputType.VerifyEmail
                    ? t('Verify-Email-Address')
                    : t('Verify-Mobile-Number')}
            </Button>
            <span
                className="mx-auto cursor-pointer text-[#3570DB]"
                onClick={() =>
                    setParamsFn({ formType: FormType.enterPassword })
                }
            >
                {t('sign-password')}
            </span>
        </form>
    )
}
export default GetVerificationCodeForm
