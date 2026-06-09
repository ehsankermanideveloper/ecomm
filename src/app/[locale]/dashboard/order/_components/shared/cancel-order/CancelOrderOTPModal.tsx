'use client'

import { useCountdown } from '@/components/auth/hooks/useTimeLeft'
import Divider from '@/components/divider'
import CountdownTimer from '@/components/downTimer'
import ResponsiveModal from '@/components/modals/responsive-modal'
import { Button } from '@/components/ui/button'
import useUser from '@/hooks/useUser'
import convertToEnglishDigits from '@/lib/convertToEnglishDigits'
import useResponsive from '@/lib/useResponsive'
import { cn } from '@/lib/utils'
import { Edit } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { useEffect, useMemo, type FC } from 'react'
import { useForm } from 'react-hook-form'
import OtpInput from 'react-otp-input'
import {
    OTP_DIGITS_COUNT,
    OTP_TTL_SECONDS,
} from '../../../_utils/cancel-order-constants'

interface CancelOrderOTPModalProps {
    open?: boolean
    onClose?: () => void
    onOpenChange?: (open: boolean) => void
    onSubmit?: (code: string) => void
    onResend?: () => void
    phoneNumber?: string
    isLoading?: boolean
    isResending?: boolean
    ttl?: number
    otpKey?: number
}

interface IFormInput {
    code: string
}

const CancelOrderOTPModal: FC<CancelOrderOTPModalProps> = ({
    open,
    onClose,
    onOpenChange,
    onSubmit,
    onResend,
    phoneNumber: propPhoneNumber,
    isLoading = false,
    isResending = false,
    ttl = OTP_TTL_SECONDS,
    otpKey = 0,
}) => {
    const t = useTranslations()
    const { isDesktop: responsiveIsDesktop } = useResponsive()
    const { phone: userPhone } = useUser()

    const isDesktop = useMemo(() => responsiveIsDesktop, [responsiveIsDesktop])

    const phoneNumber = propPhoneNumber || userPhone

    const { secondsLeft } = useCountdown({
        seconds: ttl,
        active: open,
        resetKey: otpKey,
    })

    const {
        handleSubmit,
        watch,
        setValue,
        setError,
        clearErrors,
        reset,
        formState: { errors },
    } = useForm<IFormInput>({
        defaultValues: {
            code: '',
        },
    })

    useEffect(() => {
        return () => {
            reset()
        }
    }, [open])

    const code = watch('code')

    useEffect(() => {
        if (code?.length === 6) {
            clearErrors('code')
            handleSubmit(onFormSubmit)()
        } else if (code?.length > 0) {
            setError('code', {
                message: t('verify-code-number'),
            })
        }
    }, [code, handleSubmit, clearErrors, setError, t])

    const onFormSubmit = (data: IFormInput) => {
        onSubmit?.(data.code)
    }

    const handleResend = () => {
        if (secondsLeft === 0) {
            onResend?.()
        }
    }

    const formatPhoneNumber = (phone: string) => {
        if (!phone) return ''
        if (phone.startsWith('+')) {
            return phone
        }
        return `+${phone}`
    }

    return (
        <ResponsiveModal
            open={open}
            onClose={onClose}
            onOpenChange={onOpenChange}
            modalName={isDesktop ? undefined : t('order-cancel-otp-title')}
            desktopWidth="max-w-[406px]"
            desktopHeight="max-h-[85vh]"
        >
            {({ handleClose }) => (
                <div className="flex w-full flex-col">
                    {/* Desktop: Header with Icon */}
                    {isDesktop && (
                        <div className="mb-4 flex flex-col gap-3">
                            <div className="-mt-2 flex h-12 w-12 items-center justify-center rounded-full border-8 border-warning-50 bg-warning-100 text-warning-600">
                                <Edit size={24} />
                            </div>
                            <div className="flex flex-col gap-1">
                                <p className="text-lg font-semibold text-grayscale-950">
                                    {t('order-cancel-otp-title')}
                                </p>
                            </div>
                        </div>
                    )}

                    {/* Content */}
                    <div
                        className={cn(
                            'flex flex-1 flex-col gap-4',
                            !isDesktop && 'pt-4'
                        )}
                    >
                        {/* Mobile: Title */}
                        {!isDesktop && (
                            <div className="flex flex-col gap-1">
                                <p className="text-lg font-semibold text-grayscale-950">
                                    {t('order-cancel-otp-title')}
                                </p>
                            </div>
                        )}

                        {/* Description */}
                        <p className="text-sm leading-relaxed text-grayscale-700">
                            <>
                                {t(
                                    'We-have-sent-you-a-One-Time-Password-(OTP)-to'
                                )}

                                <span className="font-medium text-primary-600">
                                    {formatPhoneNumber(phoneNumber)}
                                </span>

                                {t(
                                    'Enter-the-6-digit-code-below-to-verify-and-complete-your-account-setup'
                                )}
                            </>
                        </p>
                        <Divider />

                        {/* OTP Input */}
                        <div className="my-2">
                            <div className="mx-auto w-fit">
                                <div style={{ direction: 'ltr' }}>
                                    <OtpInput
                                        value={code}
                                        onChange={(newCode) =>
                                            setValue(
                                                'code',
                                                convertToEnglishDigits(newCode)
                                            )
                                        }
                                        shouldAutoFocus
                                        numInputs={OTP_DIGITS_COUNT}
                                        renderSeparator={
                                            <span className="w-2"></span>
                                        }
                                        inputType="tel"
                                        renderInput={(props, index) => (
                                            <input
                                                {...props}
                                                className={cn(
                                                    'border border-border-primary text-xl text-grayscale-900 placeholder:font-bold placeholder:text-grayscale-400 focus-within:outline-none',
                                                    errors.code &&
                                                        '!border-error !text-error'
                                                )}
                                                placeholder="-"
                                                onInput={(e) => {
                                                    e.currentTarget.style.borderColor =
                                                        '#3570DB'
                                                    e.currentTarget.style.color =
                                                        '#3570DB'
                                                }}
                                                onChange={(e) => {
                                                    const value =
                                                        convertToEnglishDigits(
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
                                    <span className="mt-2 block text-center text-sm text-red-500">
                                        {errors.code.message}
                                    </span>
                                )}
                            </div>
                        </div>

                        {/* Timer */}
                        <div className="mb-2">
                            <CountdownTimer
                                timeLeft={secondsLeft}
                                seconds={ttl}
                                className="mx-auto"
                            />
                        </div>

                        {/* Resend Link */}
                        <p className="text-center text-sm text-grayscale-700">
                            {t('order-cancel-otp-resend-start')}
                            <span
                                className={cn(
                                    'cursor-pointer font-medium',
                                    secondsLeft === 0 && !isResending
                                        ? 'text-primary-600'
                                        : 'text-grayscale-500'
                                )}
                                onClick={handleResend}
                            >
                                {isResending
                                    ? t('order-cancel-otp-resending')
                                    : t('order-cancel-otp-resend-link')}
                            </span>
                        </p>
                    </div>

                    {/* Footer with Submit Button */}
                    <div className="p-4">
                        <Button
                            onClick={handleSubmit(onFormSubmit)}
                            disabled={code?.length !== 6 || isLoading}
                            loading={isLoading}
                            className="h-12 w-full rounded-xl text-base font-semibold"
                        >
                            {t('order-cancel-otp-submit')}
                        </Button>
                    </div>
                </div>
            )}
        </ResponsiveModal>
    )
}

export default CancelOrderOTPModal
