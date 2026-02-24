'use client'
import useQueryParams from '@/hooks/useQueryParams'

import { Button } from '@/components/ui/button'
import { verifyEmailOrPhoneAPI } from '@/queries/user/getUserData'
import { useEffect, useState, type FC } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import OtpInput from 'react-otp-input'
import { useMutation } from '@tanstack/react-query'

import { useTranslations } from 'next-intl'
import { useParams, useRouter } from 'next/navigation'
import useParamsData, { ParamsEnum } from '@/components/auth/hooks/useParams'
import useUserData from '@/queries/user/useUserData'
import { toast } from 'react-toastify'
import convertToEnglishDigits from '@/lib/convertToEnglishDigits'
import { FormType } from '@/components/auth/AuthModal'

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
    const { locale } = useParams()
    const t = useTranslations()
    const translateAuth = useTranslations()
    const { refetch: refetchUserData } = useUserData()
    const [otp, setOtp] = useState<string | null>()
    const { push } = useRouter()
    const { param, setParamsFn } = useParamsData()
    const [timeLeft, setTimeLeft] = useState<number>(120)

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
            if (data?.success) toast.success(data?.snackbar?.message)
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
            className="flex flex-col items-start justify-center gap-4"
        >
            <div
                className="mx-auto w-fit justify-center"
                style={{ direction: 'ltr' }}
            >
                <label className="text-sm font-medium text-[#3E5D66]">
                    {t('verify-code-number')}
                </label>
                <OtpInput
                    value={otp || ''}
                    onChange={setOtp}
                    shouldAutoFocus
                    numInputs={6}
                    renderSeparator={<span className="w-2"></span>}
                    inputType="tel"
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
                                e.currentTarget.style.borderColor = '#3C44FF'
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
                {errors.code && (
                    <span className="text-red-500">{errors.code.message}</span>
                )}
            </div>
            <Button
                type="submit"
                variant="default"
                className="w-full rounded-xl"
                disabled={otp?.length !== 6 || isPending}
            >
                {t('verify')}
            </Button>

            {timeLeft === 0 ? (
                <span className="mx-auto text-[#6D6D6D]">
                    {translateAuth.rich('otp-resend', {
                        button: (chunks) => (
                            <button
                                type="button"
                                className="cursor-pointer text-primary-600"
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
                    {translateAuth.rich('otp-time', {
                        bold: (chunks) => (
                            <strong className="text-black">{chunks}</strong>
                        ),
                        time: formatTime(timeLeft),
                    })}
                </span>
            )}
        </form>
    )
}
export default GetVerificationCodeForm
