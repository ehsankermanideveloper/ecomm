'use client'
import { useCountdown } from '@/components/auth/hooks/useTimeLeft'
import CountdownTimer from '@/components/downTimer'
import Modal2 from '@/components/modals/modal2'
import { Button } from '@/components/ui/button'
import { Form } from '@/components/ui/form'
import useQueryParamsNoReload from '@/hooks/useQueryParams'
import convertToEnglishDigits from '@/lib/convertToEnglishDigits'
import { cn } from '@/lib/utils'
import { useSendOTP } from '@/queries/auth'
import useProfile from '@/queries/profile/useProfile'
import useUserData from '@/queries/user/useUserData'
import { Edit2 } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { useSearchParams } from 'next/navigation'
import { FC, useCallback, useEffect, useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import OTPInput from 'react-otp-input'

interface IOtpCode {
    className?: string
}

const OtpComponent = () => {
    const t = useTranslations()
    const { clear } = useQueryParamsNoReload()
    const query = useSearchParams()
    const search = new URLSearchParams(query.toString())
    
    const emailOrPhoneNumber = query.get('emailOrPhoneNumber')
    const isOtp = query.get('isOtp') === 'true'
    const ttl = query.get('ttl')

    const [isError, setIsError] = useState<boolean>(false)
    const [isConfirmed, setIsConfirmed] = useState<boolean>(false)

    const form = useForm()

    const sendOTP = useSendOTP()
    const { verifyCode, requestCode } = useProfile()
    const { userData, refetch } = useUserData()

    const sendCode = useCallback(() => {
        if (emailOrPhoneNumber) {
            sendOTP.mutateAsync(
                { emailOrPhoneNumber },
                {
                    onSuccess: ({ success, result }) => {
                        if (success && result) {
                            if (result.ttl) {
                                search.set('ttl', String(result.ttl))
                            }
                            search.set('sendCode', 'true')
                        }
                    },
                }
            )
        }
    }, [])

    useEffect(() => {
        if (isOtp && emailOrPhoneNumber) sendCode()
    }, [isOtp, emailOrPhoneNumber, sendCode])

    const onSubmit = (data: any) => {
        const { otp } = data

        if (otp) {
            verifyCode.mutateAsync(
                { code: otp },
                {
                    onSuccess: ({ success, snackbar }) => {
                        if (success) {
                            refetch()
                            search.set('verifyCode', 'true')
                        } else {
                            setIsError(true)
                        }
                    },
                }
            )
        }
    }

    const { secondsLeft } = useCountdown({ seconds: Number(ttl) })

    const handleResend = () => {
        if (secondsLeft === 0) {
            search.set('ttl', '0')
            requestCode.mutateAsync(undefined, {
                onSuccess: ({ success, result }) => {
                    if (success && result)
                        if (result.ttl) search.set('ttl', String(result.ttl))
                },
            })
        }
    }

    return (
        <Form {...form}>
            <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="relative flex flex-col gap-4"
            >
                <div className="-mt-4 flex h-12 w-12 items-center justify-center rounded-full border-8 border-primary-50 bg-primary-100">
                    <Edit2 size="20" className="text-primary-500" />
                </div>

                <div>
                    <p className="text-lg font-bold text-grayscale-950">
                        {t('verification-code-title')}
                    </p>
                    <p className="text-grayscale-700">
                        {t.rich('verification-code-message', {
                            phone: () => (
                                <span className="text-primary-500" dir="ltr">
                                    {userData?.phone}
                                </span>
                            ),
                        })}
                    </p>
                </div>

                <Controller
                    name="otp"
                    control={form.control}
                    rules={{
                        required: true,
                    }}
                    render={({ field }) => (
                        <OTPInput
                            {...field}
                            shouldAutoFocus
                            numInputs={6}
                            renderSeparator={<span className="w-2" />}
                            inputType="tel"
                            renderInput={(props) => (
                                <input
                                    {...props}
                                    className={cn(
                                        'border text-xl placeholder:font-bold focus-within:outline-none',
                                        isError
                                            ? '!border-error-500 !text-error-500'
                                            : 'border-[#ACC6CD] text-grayscale-950 placeholder:text-[#3E5D66]',
                                        {
                                            'border-[#3570DB] text-[#3570DB]':
                                                field?.value?.length > 0,
                                        }
                                    )}
                                    placeholder=""
                                    onChange={(e) => {
                                        const value = convertToEnglishDigits(
                                            e.target.value
                                        )
                                        e.target.value = value
                                        if (value?.length) setIsConfirmed(true)
                                        props.onChange?.({
                                            ...e,
                                            target: {
                                                ...e.target,
                                                value,
                                            },
                                        })
                                    }}
                                    disabled={verifyCode?.isPending}
                                />
                            )}
                            containerStyle={{
                                direction: 'ltr',
                                marginRight: 'auto',
                                marginLeft: 'auto',
                            }}
                            inputStyle={{
                                direction: 'ltr',
                                width: 48,
                                height: 48,
                                borderRadius: 12,
                                fontSize: 20,
                            }}
                        />
                    )}
                />

                <CountdownTimer
                    timeLeft={secondsLeft}
                    seconds={Number(ttl)}
                    className="mx-auto"
                />

                <div className="mx-auto text-[#6D6D6D]">
                    {t('Didn’t-get-the-code')}
                    <button
                        type="button"
                        onClick={handleResend}
                        disabled={requestCode?.isPending || secondsLeft > 0}
                    >
                        <strong
                            className={cn('font-medium text-[#6D6D6D]', {
                                'cursor-pointer text-primary-600':
                                    secondsLeft === 0,
                            })}
                        >
                            {t('resend')} {requestCode?.isPending ? '...' : ''}
                        </strong>
                    </button>
                </div>

                <div className="mt-3 flex flex-col items-center gap-4">
                    <Button
                        type={isConfirmed ? 'submit' : 'button'}
                        disabled={!isConfirmed || verifyCode?.isPending}
                        className="w-full"
                    >
                        {t('verify')} {verifyCode?.isPending ? '...' : ''}
                    </Button>

                    <Button
                        type="button"
                        variant={'link'}
                        className="font-semibold text-primary-600 underline"
                        onClick={() => clear('isOtp')}
                    >
                        {t('skip')}
                    </Button>
                </div>
            </form>
        </Form>
    )
}

export const OtpCode: FC<IOtpCode> = ({ className }) => {
    const { clear } = useQueryParamsNoReload()
    const query = useSearchParams()
    const isOtp = query.get('isOtp') === 'true'
    return (
        <Modal2
            open={isOtp}
            onClose={() => clear('isOtp')}
            className={cn('max-w-md', className)}
            trigger
            component={<OtpComponent />}
        />
    )
}
