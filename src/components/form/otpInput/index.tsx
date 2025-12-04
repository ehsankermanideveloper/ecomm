import { cn } from '@/lib/utils'
import React, { useState } from 'react'
import OtpInput from 'react-otp-input'

interface OtpFieldProps {
    value: string
    onChange: (val: string) => void
    error?: string
    numInputs?: number
}

const convertToEnglishDigits = (str: string) => {
    return str.replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))
}

export default function OtpField({
    value,
    onChange,
    error,
    numInputs = 6,
}: OtpFieldProps) {
    const [activeIndex, setActiveIndex] = useState<number | null>(null)

    return (
        <div>
            <div className="mx-auto w-fit" style={{ direction: 'ltr' }}>
                <OtpInput
                    value={value}
                    onChange={(code) => onChange(code)}
                    shouldAutoFocus
                    numInputs={numInputs}
                    inputType="tel"
                    renderSeparator={<span className="w-2"></span>}
                    renderInput={(props) => (
                        <input
                            {...props}
                            placeholder="-"
                            className={cn(
                                `border border-[#ACC6CD] text-xl text-[#000] placeholder:font-bold placeholder:text-[#3E5D66] focus-within:outline-none ${error ? '!border-error !text-error' : ''} `,
                                props?.value
                                    ? 'border-primary-600 text-primary-600'
                                    : 'border-grayscale-300 text-grayscale-300'
                            )}
                            onChange={(e) => {
                                const val = convertToEnglishDigits(
                                    e.target.value
                                )
                                e.target.value = val

                                props.onChange?.({
                                    ...e,
                                    target: { ...e.target, value: val },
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
            {error && <span className="text-red-500">{error}</span>}
        </div>
    )
}
