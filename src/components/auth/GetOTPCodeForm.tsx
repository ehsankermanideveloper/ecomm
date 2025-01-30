'use client'
import {
    ForgetResponseData,
    LoginResponseData,
    TypeOfAction,
    verifyOTP,
} from '@/queries/auth'
import { login } from '@/redux/auth/authSlice'
import { useAppDispatch } from '@/redux/store'
import { useMutation } from '@tanstack/react-query'
import { Edit } from 'iconsax-react'

import useLoading from '@/hooks/useLoading'
import { usePathname, useRouter } from '@/navigation'
import { useTranslations } from 'next-intl'
import { useEffect, useState, type FC } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import OtpInput from 'react-otp-input'
import { FormType } from '.'
import { Button } from '../ui/button'
import useParams, { ParamsEnum } from './hooks/useParams'
import { InputWithActionButton } from '../form/inputWithActionButton'

interface GetVerificationCodeFormProps {
    redirect?: boolean
}

interface IFormInput {
    emailOrPhoneNumber: string
    firstName: string
    lastName: string
    code: string
    type: TypeOfAction
}

const GetVerificationCodeForm: FC<GetVerificationCodeFormProps> = ({
    redirect = true,
}) => {
    const [otp, setOtp] = useState<string | null>()
    const [timeLeft, setTimeLeft] = useState<number>(120)

    const t = useTranslations()
    const translateAuth = useTranslations('auth')
    const pathname = usePathname()
    const { setLoading } = useLoading()
    const dispatch = useAppDispatch()

    const { param, setParamsFn, clearParams } = useParams()
    const type = param(ParamsEnum.type)
    const backUrl = param(ParamsEnum.backUrl)
    const router = useRouter()
    const codeTime = param(ParamsEnum.codeTime)
    const emailOrPhoneNumber = param(ParamsEnum.emailOrPhoneNumber) ?? ''

    const {
        handleSubmit,
        setValue,
        setError,
        register,
        clearErrors,
        formState: { errors },
    } = useForm<IFormInput>()

    const { mutate, isError, isSuccess, data, error, isPending } = useMutation({
        mutationFn: verifyOTP,
        onSuccess: ({ success, result, snackbar }) => {
            if (!success) {
                setError('code', {
                    type: 'manual',
                    message: snackbar?.message,
                })
                return
            }
            if (result?.token && type === TypeOfAction.SIGNUP) {
                dispatch(
                    login(result.token as LoginResponseData['token'])
                ).then(async () => {
                    setParamsFn({ formType: FormType.welcome })
                })
            } else if (result?.token && type === TypeOfAction.SIGNIN) {
                dispatch(
                    login(result.token as LoginResponseData['token'])
                ).then(async () => {
                    setParamsFn({ formType: FormType.welcome })
                })
            } else if (result?.token && type === TypeOfAction.SIGNIN) {
                clearParams()
                if (redirect) {
                    // @ts-expect-error
                    router.push(`/${backUrl ?? '/'}`)
                } else {
                    router.replace(pathname)
                }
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
        mutate({...data,
            code: data.code,
            emailOrPhoneNumber,
            type: (type as TypeOfAction) || TypeOfAction.SIGNIN,
        })
    }
    useEffect(() => {
        if (otp) {
            setValue('code', otp)
            clearErrors('code')
        }
    }, [otp])

    useEffect(() => {
        if (isSuccess && data?.result?.token && type === TypeOfAction.SIGNUP)
            dispatch(
                login(data?.result?.token as LoginResponseData['token'])
            ).then(async () => {
                setParamsFn({ formType: FormType.welcome })
            })
        else if (
            isSuccess &&
            data?.result?.token &&
            type === TypeOfAction.SIGNIN
        )
            dispatch(
                login(data?.result?.token as LoginResponseData['token'])
            ).then(async () => {
                if (redirect)
                    // @ts-expect-error
                    router.push(`/${backUrl ?? '/'}`)
            })
        else if (
            isSuccess &&
            data?.result?.token &&
            type === TypeOfAction.FORGOTPASSWORD
        ) {
            setParamsFn({
                formType: FormType.changePassword,
                token: data.result.token as ForgetResponseData['token'],
            })
        } else if (isError && error.message) {
            setError('code', { message: error.message, type: 'manual' })
        }

        setLoading(isPending)
    }, [isSuccess, isError, data, isPending])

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
            <span className="text-3xl font-bold">
                {translateAuth('verify-title')}
            </span>
            <span className="text-lg font-normal text-[#4B737E]">
                {translateAuth.rich('verify-description', {
                    bold: (chunks) => (
                        <strong className="text-black">{chunks}</strong>
                    ),
                    user: emailOrPhoneNumber,
                })}
            </span>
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
                        value={otp ?? ''}
                        onChange={setOtp}
                        shouldAutoFocus
                        numInputs={6}
                        renderSeparator={<span className="w-2"></span>}
                        inputType="number"
                        renderInput={(props, index) => (
                            <input
                                {...props}
                                className={`border border-[#ACC6CD] text-xl text-[#000] placeholder:font-bold placeholder:text-[#3E5D66] focus-within:outline-none ${
                                    otp?.length === 6
                                        ? isError
                                            ? '!border-error !text-error'
                                            : ''
                                        : ''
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
            {type === TypeOfAction.SIGNUP && (
                <>
                    <label className="text-sm font-medium text-[#3E5D66]">
                        {translateAuth('otp-label')}
                    </label>
                    <InputWithActionButton
                        placeholder={t('first-name')}
                        label={t('first-name')}
                        {...register('firstName', {
                            required: t('first-name-required'),
                        })}
                        error={errors?.firstName?.message}
                    />

                    <InputWithActionButton
                        {...register('lastName', {
                            required: t('last-name-required'),
                        })}
                        placeholder={t('last-name')}
                        label={t('last-name')}
                        error={errors?.lastName?.message}
                    />
                </>
            )}
            <Button
                disabled={isPending}
                type="submit"
                className="float-right h-12 w-full rounded-[0.75rem] bg-primary-600 px-3 py-5 text-base font-semibold text-[#fff] lg:h-fit lg:px-7 lg:py-4 lg:text-lg"
            >
                {t('verify')}
            </Button>
            <span
                className="mx-auto cursor-pointer text-[#3570DB]"
                onClick={() =>
                    setParamsFn({ formType: FormType.enterPassword })
                }
            >
                {t('sign-password')}
            </span>
            {timeLeft === 0 ? (
                <span className="mx-auto text-[#6D6D6D]">
                    Didn’t get the code?
                    <strong
                        className="cursor-pointer text-[#3570DB]"
                        onClick={() =>
                            setParamsFn({ formType: FormType.captchaCode })
                        }
                    >
                        {t('resend')}
                    </strong>
                </span>
            ) : (
                <span className="mx-auto text-[#6D6D6D]">
                    {translateAuth.rich('otp-time', {
                        bold: (chunks) => (
                            <strong className="text-grayscale-950">
                                {chunks}
                            </strong>
                        ),
                        time: formatTime(timeLeft),
                    })}
                </span>
            )}
        </form>
    )
}
export default GetVerificationCodeForm
