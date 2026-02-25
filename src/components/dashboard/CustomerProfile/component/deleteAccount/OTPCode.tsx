import { useCountdown } from '@/components/auth/hooks/useTimeLeft'
import CountdownTimer from '@/components/downTimer'
import { Button } from '@/components/ui/button'
import convertToEnglishDigits from '@/lib/convertToEnglishDigits'
import { cn } from '@/lib/utils'
import useProfile, { ResultRequestCode } from '@/queries/profile/useProfile'
import useUserData from '@/queries/user/useUserData'
import { Edit2 } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { useEffect, useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import OTPInput from 'react-otp-input'
import { toast } from 'react-toastify'

type Props = {
    onClose?: () => void
    responseOTP?: ResultRequestCode
}

export default function OTPCode({ onClose, responseOTP }: Props) {
    const t = useTranslations()

    const [isError, setIsError] = useState(false)
    const [isConfirmed, setIsConfirmed] = useState<boolean>(false)
    const [ttl, setTtl] = useState<number>()
    const { verifyCode, requestCode } = useProfile()
    const { user, refetch } = useUserData()
    const userData = user?.user
    const { handleSubmit, control } = useForm()

    const onSubmit = (data: any) => {
        const { otp } = data

        if (otp) {
            verifyCode.mutateAsync(
                { code: otp },
                {
                    onSuccess: (res) => {
                        if (res.success) {
                            refetch()
                            onClose?.()
                        } else {
                            setIsError(true)
                        }

                        toast[res.success ? 'success' : 'warn'](
                            res?.snackbar?.message
                        )
                    },
                }
            )
        }
    }

    const { secondsLeft } = useCountdown({ seconds: Number(ttl) })

    const handleResend = () => {
        if (secondsLeft === 0) requestCode.mutateAsync()
    }

    useEffect(() => {
        if (responseOTP?.ttl) setTtl(responseOTP?.ttl)
        if (requestCode?.data?.result?.ttl)
            setTtl(requestCode?.data?.result?.ttl)
    }, [requestCode?.data?.success, responseOTP?.ttl])

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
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
                control={control}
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
                                        'border-primary-600 text-primary-600':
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
                    disabled={requestCode?.isPending}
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

            <div className="mt-3 flex items-center gap-4">
                <Button
                    type="button"
                    variant={'outline'}
                    className="text-grayscale-900"
                    onClick={onClose}
                >
                    {t('cancel')}
                </Button>
                <Button
                    type={isConfirmed ? 'submit' : 'button'}
                    disabled={!isConfirmed || verifyCode?.isPending}
                >
                    {t('confirm')} {verifyCode?.isPending ? '...' : ''}
                </Button>
            </div>
        </form>
    )
}
