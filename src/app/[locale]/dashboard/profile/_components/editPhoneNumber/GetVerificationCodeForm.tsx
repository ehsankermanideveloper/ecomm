'use client'
import useQueryParams from '@/hooks/useQueryParams'

import { Button } from '@/components/ui/button'
import { verifyEmailOrPhoneAPI } from '@/queries/user/getUserData'
import { useMutation } from '@tanstack/react-query'
import { useEffect, useState, type FC } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import OtpInput from 'react-otp-input'

import CircularTimer from '@/app/[locale]/dashboard/profile/_components/CircularTimer'
import { cn } from '@/lib/utils'
import { useRouter } from '@/navigation'
import useProfile from '@/queries/profile/useProfile'
import useUserData from '@/queries/user/useUserData'
import { useTranslations } from 'next-intl'
import { toast } from 'react-toastify'

interface GetVerificationCodeFormProps {
    handleClose?: () => void
    onSuccessFn?: () => void
    ttl: number
}

interface IFormInput {
    emailOrPhoneNumber: string
    code: string
}

const GetVerificationCodeForm: FC<GetVerificationCodeFormProps> = ({
    handleClose,
    onSuccessFn,
    ttl,
}) => {
    const t = useTranslations()
    const [otp, setOtp] = useState<string | null>()
    const { push } = useRouter()
    const { param, setParam } = useQueryParams()
    const { refetch: refetchUserData } = useUserData()
    const [timeLeft, setTimeLeft] = useState<number>(0)

    const emailOrPhoneNumber = param('PhoneNumber') as string

    const { requestCode } = useProfile()

    const {
        handleSubmit,
        setValue,
        setError,
        clearErrors,
        formState: { errors },
    } = useForm<IFormInput>()

    // useEffect(() => {
    //     const timerId = setInterval(() => {
    //         setTimeLeft((prevTime) => (prevTime > 0 ? prevTime - 1 : 0))
    //     }, 1000)
    //     return () => clearInterval(timerId)
    // }, [])

    const { mutate, data, isPending, isSuccess, isError, error } = useMutation({
        mutationFn: verifyEmailOrPhoneAPI,
        onSuccess: (data) => {
            if (data?.success) {
                onSuccessFn?.()
                toast.success(data?.snackbar?.message)
            } else toast.error(data?.snackbar?.message)
        },
        onError: (error) => {
            toast.error('Something went wrong!')
        },
    })

    const onSubmit: SubmitHandler<IFormInput> = (data) => {
        mutate({
            code: data.code,
            emailOrPhoneNumber,
        })
    }

    useEffect(() => {
        if (ttl > 0) setTimeLeft(ttl)
    }, [ttl])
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
            push(`/dashboard/profile`)
        } else if (isError && error.message)
            setError('code', { message: error.message, type: 'manual' })

        if (data?.snackbar?.message)
            setError('code', { message: data?.snackbar?.message })
    }, [isSuccess, isError, data])

    const formatTime = (time: number) => {
        const minutes = Math.floor(time / 60)
        const seconds = time % 60
        return `${minutes}:${seconds < 10 ? `0${seconds}` : seconds}`
    }

    const handleResend = () => {
        if (timeLeft === 0) {
            // setParam([{ name: 'ttl', value: '0' }])
            requestCode.mutateAsync(undefined, {
                onSuccess: ({ success, result }) => {
                    if (success && result)
                        setParam([{ name: 'ttl', value: String(result.ttl) }])
                },
            })
        }
    }
    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col items-start justify-center gap-4"
        >
            <div>
                <p className="text-lg font-bold text-grayscale-950">
                    {t('verification-code-title')}
                </p>
                <p className="text-grayscale-700">
                    <>
                        {t('We-have-sent-you-a-One-Time-Password-(OTP)-to')}

                        <span className="font-medium text-primary-600">
                            {emailOrPhoneNumber}
                        </span>

                        {t(
                            'Enter-the-6-digit-code-below-to-verify-and-complete-your-account-setup'
                        )}
                    </>
                </p>
            </div>
            <div
                className="mx-auto justify-center"
                style={{ direction: 'ltr' }}
            >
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

            <div className="mx-auto py-2">
                <CircularTimer
                    size={80}
                    initialSeconds={timeLeft}
                    strokeWidth={2}
                    onChange={(count) => {
                        setTimeLeft(count)
                    }}
                />
            </div>

            <div className="mx-auto text-[#6D6D6D]">
                {t('Didn’t-get-the-code')}
                <button
                    type="button"
                    onClick={handleResend}
                    disabled={requestCode?.isPending || timeLeft > 0}
                >
                    <strong
                        className={cn('font-medium text-[#6D6D6D]', {
                            'cursor-pointer text-primary-600': timeLeft === 0,
                        })}
                    >
                        {t('resend')} {requestCode?.isPending ? '...' : ''}
                    </strong>
                </button>
            </div>
            <Button
                type="submit"
                variant="default"
                className="w-full rounded-xl"
                disabled={otp?.length !== 6 || isPending}
            >
                {t('verify')}
            </Button>

            <Button
                type="button"
                variant={'link'}
                className="mx-auto font-semibold text-primary-600 underline"
                onClick={handleClose}
            >
                {t('skip')}
            </Button>

            {/* {timeLeft === 0 ? (
                <span className="mx-auto text-[#6D6D6D]">
                    {t('Didn’t-get-the-code')}

                    <strong
                        className="cursor-pointer text-primary-600"
                        onClick={() =>
                            timeLeft > 0 &&
                            setParam([
                                { name: 'form', value: FormType.captchaCode },
                            ])
                        }
                    >
                        Resend
                    </strong>
                </span>
            ) : (
                <span className="mx-auto text-[#6D6D6D]">
                    Remaining time:{' '}
                    <strong className="text-black">
                        {formatTime(timeLeft)}
                    </strong>
                </span>
            )} */}
        </form>
    )
}
export default GetVerificationCodeForm
