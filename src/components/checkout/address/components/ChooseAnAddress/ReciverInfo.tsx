import { Checkbox } from '@/components/ui/checkbox'
import { useTranslations } from 'next-intl'
import React, { useEffect, useState } from 'react'

import { InputWithActionButton } from '@/components/form/inputWithActionButton'
import { Textarea } from '@/components/ui/textarea'
import useDir from '@/hooks/useDir'
import { cn } from '@/lib/utils'
import { useAddresses } from '@/queries/addresses/addresses'
import useUserData from '@/queries/user/useUserData'
import { Controller, useForm } from 'react-hook-form'
import { PhoneNumberInput } from '@/components/form/phoneNumberInput'

type ReceiverInfoForm = {
    deliveryDescription?: string
    name?: string
    phone?: string
}

export default function ReceiverInfo() {
    const t = useTranslations()
    const { userData } = useUserData()

    const lastName = userData?.lastName
    const firstName = userData?.firstName
    const phone = userData?.phone

    const [isRecipient, setIsRecipient] = useState<boolean>(false)

    const { countries } = useAddresses()

    const afghanistanPhoneValidation = countries?.find(
        (country) =>
            country?.countryCode === 'AFN' ||
            country?.countryCode === 'AF' ||
            country?.countryCode === 'AFG'
    )?.phoneValidation

    const form = useForm<ReceiverInfoForm>()

    const onFocusScroll = (e: React.FocusEvent<HTMLElement>) => {
        e.currentTarget.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
    }

    useEffect(() => {
        if (isRecipient) {
            form.setValue('name', `${firstName} ${lastName}`.trim())
            form.setValue('phone', phone)
        }
    }, [isRecipient, firstName, lastName, phone])

    return (
        <div className='flex flex-col gap-2'>
            <label className="flex items-center gap-2">
                <Checkbox
                    checked={true}
                    onCheckedChange={(checked) => setIsRecipient(!!checked)}
                />
                <span className="text-grayscale-950">
                    {t('recipient-myself')}
                </span>
            </label>

            <div className="grid gap-4 lg:grid-cols-2">
                <Controller
                    control={form.control}
                    name="name"
                    rules={{ required: t('name-required') }}
                    render={({ field }) => (
                        <InputWithActionButton
                            label={t('name')}
                            placeholder={t('name-placeholder')}
                            disabled={isRecipient}
                            className={cn(
                                isRecipient &&
                                    'bg-grayscale-50 text-grayscale-600'
                            )}
                            onFocus={onFocusScroll}
                            {...field}
                            onBlur={() => {
                                field.onBlur()
                            }}
                        />
                    )}
                />
                <Controller
                    control={form.control}
                    name="phone"
                    rules={{
                        required: t('phone-require'),
                        validate: (value) => {
                            const rawValue = value?.trim() ?? ''
                            const normalizedValue = rawValue
                                .replace(/[۰-۹]/g, (d) =>
                                    String(d.charCodeAt(0) - 1776)
                                )
                                .replace(/[٠-٩]/g, (d) =>
                                    String(d.charCodeAt(0) - 1632)
                                )
                                .replace(/[\s-]/g, '')
                            const afghanistanPhoneRegex =
                                afghanistanPhoneValidation?.regex

                            if (!afghanistanPhoneRegex) return t('phone-valid')
                            return (
                                RegExp(afghanistanPhoneRegex).test(
                                    normalizedValue
                                ) ||
                                (normalizedValue.startsWith('+93')
                                    ? t('phone-valid')
                                    : t('phone-valid-afghanistan'))
                            )
                        },
                    }}
                    render={({ field }) => (
                        <PhoneNumberInput
                            label={t('phone-number')}
                            placeholder={`+93 ${afghanistanPhoneValidation?.placeHolder ?? '701234567'}`}
                            disabled={isRecipient}
                            className={cn('my-1',
                                isRecipient &&
                                    'bg-grayscale-50 text-grayscale-600'
                            )}
                            dir="ltr"
                            {...field}
                            onBlur={() => {
                                field.onBlur()
                            }}
                            onFocus={onFocusScroll}
                        />
                    )}
                />
            </div>

            <Controller
                control={form.control}
                name="deliveryDescription"
                render={({ field }) => (
                    <div >
                        <span className="text-sm font-semibold text-grayscale-700">{t('delivery-instructions')}</span>
                        <Textarea
                            className="overflow-hidden"
                            placeholder={t('delivery-instructions-placeholder')}
                            onFocus={onFocusScroll}
                            {...field}
                            onBlur={() => {
                                field.onBlur()
                            }}
                        />
                    </div>
                )}
            />
        </div>
    )
}
