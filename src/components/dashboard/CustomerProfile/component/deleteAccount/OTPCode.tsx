import useParams from '@/components/auth/hooks/useParams'
import { useCountdown } from '@/components/auth/hooks/useTimeLeft'
import CountdownTimer from '@/components/downTimer'
import { Button } from '@/components/ui/button'
import convertToEnglishDigits from '@/lib/convertToEnglishDigits'
import formatAfghanPhoneNumber from '@/lib/formatAfghanPhoneNumber'
import { cn } from '@/lib/utils'
import useUserData from '@/queries/user/useUserData'
import { Edit2 } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import React, { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import OTPInput from 'react-otp-input'

export default function OTPCode() {
    const [code, setCode] = useState('')
    const isError = false

    const t = useTranslations()
    const { user } = useUserData()
    const userData = user?.user

    const ttl = 2

    const onSubmit = () => {}

    const { handleSubmit, control } = useForm()

    const { param, setParamsFn, clearParams } = useParams()

    const { secondsLeft } = useCountdown({ seconds: Number(ttl) })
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
                    Enter Verification Code
                </p>
                <p className="text-grayscale-700">
                    We have sent you a One Time Password (OTP) to{' '}
                    <span className="text-primary-500">{userData?.phone}</span>.
                    Enter the 6-digital code from your mobile number to verify
                    and continue.
                </p>
            </div>
            <Controller
                name="otp-code"
                control={control}
                render={({ field, fieldState }) => (
                    <OTPInput
                        {...field}
                        shouldAutoFocus
                        numInputs={6}
                        renderSeparator={<span className="w-2" />}
                        inputType="tel"
                        renderInput={(props, index) => (
                            <input
                                {...props}
                                className={cn(
                                    'border text-xl placeholder:font-bold focus-within:outline-none',
                                    {
                                        'border-[#ACC6CD] text-[#000] placeholder:text-[#3E5D66]':
                                            !isError,
                                        'border-error text-error': isError,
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
                seconds={Number(ttl ?? 120)}
                className="mx-auto"
            />

            {
                <span className="mx-auto text-[#6D6D6D]">
                    {t('Didn’t-get-the-code')}
                    <strong
                        className={cn(
                            'font-medium text-[#6D6D6D]',
                            secondsLeft === 0 &&
                                'cursor-pointer text-primary-600'
                        )}
                        onClick={() => {
                            if (secondsLeft === 0) {
                                // setParamsFn({ formType: FormType.captchaCode })
                            }
                        }}
                    >
                        {` ${t('resend')} `}
                    </strong>
                </span>
            }

            <div className="mt-3 flex items-center gap-4">
                <Button
                    type="button"
                    variant={'outline'}
                    className="text-grayscale-900"
                >
                    Cancel
                </Button>
                <Button type="submit">Enter</Button>
            </div>
        </form>
    )
}
