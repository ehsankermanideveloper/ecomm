'use client'

import { Button } from '@/components/ui/button'
import { verifyEmailOrPhoneAPI } from '@/queries/user/getUserData'
import { useMutation } from '@tanstack/react-query'
import { useEffect, useState, type FC } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import OtpInput from 'react-otp-input'

import { FormType } from '@/components/auth/AuthModal'
import useParamsData, { ParamsEnum } from '@/components/auth/hooks/useParams'
import useDir from '@/hooks/useDir'
import { Locale } from '@/i18n/routing'
import convertToEnglishDigits from '@/lib/convertToEnglishDigits'
import useResponsive from '@/lib/useResponsive'
import { cn } from '@/lib/utils'
import useUserData from '@/queries/user/useUserData'
import { TickCircle } from 'iconsax-react'
import { useLocale, useTranslations } from 'next-intl'
import { useRouter } from 'next/navigation'
import { toast } from 'react-toastify'
import { toastMessage } from '../../_data'
import CircularTimer from '../CircularTimer'

interface GetVerificationCodeFormProps {
    handleClose?: () => void
}

interface IFormInput {
    emailOrPhoneNumber: string
    code: string
}

const GetVerificationCodeForm: FC<GetVerificationCodeFormProps> = ({
    handleClose,
}) => {
    const locale = useLocale() as Locale
    const t = useTranslations()
    const dir = useDir()
    const { isDesktop } = useResponsive()
    const { refetch: refetchUserData } = useUserData()
    const [otp, setOtp] = useState<string | null>()
    const { push } = useRouter()
    const { param, setParamsFn, clearParams } = useParamsData()
    const [timeLeft, setTimeLeft] = useState<number>(120)

    const [isResend, setIsResend] = useState<boolean>(false)

    const {
        handleSubmit,
        setValue,
        setError,
        clearErrors,
        formState: { errors },
    } = useForm<IFormInput>()

    useEffect(() => {
        const timerId = setInterval(() => {
            setTimeLeft((prevTime) => (prevTime > 0 ? prevTime - 1 : 0))
        }, 1000)
        return () => clearInterval(timerId)
    }, [])

    const { mutate, data, isPending, isSuccess, isError, error } = useMutation({
        mutationFn: verifyEmailOrPhoneAPI,
        onSuccess: (data) => {
            if (data?.success)
                toast.success(
                    <div
                        dir={dir}
                        className="flex w-full flex-col items-start justify-start gap-4 bg-success-50 p-4 text-success-700 lg:flex-row"
                    >
                        <TickCircle size="32" />
                        <div className="flex flex-col justify-start gap-2">
                            <p className="text-sm font-semibold">
                                {toastMessage[locale]?.title}
                            </p>
                            <p className="text-sm">
                                {toastMessage[locale]?.description}
                            </p>
                        </div>
                    </div>,
                    {
                        icon: false,
                        position: 'top-center',
                        className:
                            '!bg-success-50 w-[90vw] lg:w-[787px] text-success-700 border border-success-300 rounded relative p-0',
                    }
                )
            else toast.error(data?.snackbar?.message)
        },
        onError: (error) => {
            toast.error('Something went wrong!')
        },
    })

    const onSubmit: SubmitHandler<IFormInput> = (data, e) => {
        e?.preventDefault()
        mutate({
            code: data.code,
            emailOrPhoneNumber: param(ParamsEnum.emailOrPhoneNumber) || '',
        })
    }
    useEffect(() => {
        if (otp) {
            setValue('code', otp)
            clearErrors('code')
        }
    }, [otp])

    useEffect(() => {
        if (isSuccess && data?.success) {
            refetchUserData()
            handleClose?.()
            push(`/${locale}/dashboard/profile`)
        } else if (isError && error.message)
            setError('code', { message: error.message, type: 'manual' })

        if (data?.snackbar?.message)
            setError('emailOrPhoneNumber', { message: data?.snackbar?.message })
    }, [isSuccess, isError, data])

    const formatTime = (time: number) => {
        const minutes = Math.floor(time / 60)
        const seconds = time % 60
        return `${minutes}:${seconds < 10 ? `0${seconds}` : seconds}`
    }

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-6 max-md:h-full"
        >
            {isDesktop && (
                <div>
                    <strong className="text-lg font-semibold text-grayscale-950">
                        {param(ParamsEnum.emailOrPhoneNumber)
                            ? t('verify-new-email')
                            : t('verify-new-phone')}
                    </strong>
                    <p className="text-sm text-grayscale-700">
                        {t.rich('verify-new-email-description', {
                            phone: () => (
                                <span className="text-primary-500" dir="ltr">
                                    {param(ParamsEnum.emailOrPhoneNumber)}
                                </span>
                            ),
                        })}
                    </p>
                </div>
            )}
            <div className="justify-center">
                {/* <label className="text-sm font-medium text-[#3E5D66]">
                    {t('verify-code-number')}
                </label> */}
                <div dir="ltr" className="mx-auto w-fit">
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
                                className={`border border-[#ACC6CD] text-xl text-grayscale-950 placeholder:font-bold placeholder:text-grayscale-700 focus-within:outline-none ${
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
            <div className="flex justify-center py-4">
                <CircularTimer
                    size={70}
                    strokeWidth={2}
                    initialSeconds={120}
                    onChange={(remainingSeconds) => {
                        if (remainingSeconds === 0) setIsResend(true)
                    }}
                />
            </div>
            <div className="flex justify-center">
                <span className="text-grayscale-700" dir="rtl">
                    {t.rich('otp-resend', {
                        time: formatTime(timeLeft),
                        button: (chunks) => (
                            <button
                                type="button"
                                className={cn(
                                    isResend ? 'text-primary-600' : ''
                                )}
                                onClick={() => {
                                    setParamsFn({
                                        formType: FormType.captchaCode,
                                    })
                                    setIsResend(false)
                                }}
                                disabled={!isResend}
                            >
                                {chunks}
                            </button>
                        ),
                    })}
                </span>
            </div>

            <Button
                type="button"
                variant="secondary"
                className="w-full rounded-xl"
                onClick={() => {
                    clearParams()
                }}
            >
                {param(ParamsEnum.emailOrPhoneNumber)
                    ? t('change-email')
                    : t('change-phone')}
            </Button>

            <Button
                type="submit"
                variant="default"
                className="w-full rounded-xl max-md:mt-auto"
                disabled={otp?.length !== 6 || isPending}
            >
                {t('verify')}
            </Button>

            {/* {timeLeft === 0 ? (
                <span className="mx-auto text-[#6D6D6D]">
                    {t.rich('otp-resend', {
                        button: (chunks) => (
                            <button
                                type="button"
                                className="cursor-pointer text-[#3570DB]"
                                onClick={() =>
                                    setParamsFn({
                                        formType: FormType.captchaCode,
                                    })
                                }
                            >
                                {chunks}
                            </button>
                        ),
                        time: formatTime(timeLeft),
                    })}
                </span>
            ) : (
                <span className="mx-auto text-[#6D6D6D]">
                    {t.rich('otp-time', {
                        bold: (chunks) => (
                            <strong className="text-black">{chunks}</strong>
                        ),
                        time: formatTime(timeLeft),
                    })}
                </span>
            )} */}
        </form>
    )
}
export default GetVerificationCodeForm
