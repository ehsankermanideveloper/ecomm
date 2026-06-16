import { Checkbox } from '@/components/ui/checkbox'
import { useTranslations } from 'next-intl'
import React, { useCallback, useEffect } from 'react'

import { InputWithActionButton } from '@/components/form/inputWithActionButton'
import { PhoneNumberInput } from '@/components/form/phoneNumberInput'
import { Textarea } from '@/components/ui/textarea'
import { cn } from '@/lib/utils'
import { useAddresses } from '@/queries/addresses/addresses'
import { AddRecipientInfoAPIProps } from '@/queries/cart/useCart'
import useUserData from '@/queries/user/useUserData'
import { Controller, useFormContext } from 'react-hook-form'

export default function ReceiverInfo() {
    const t = useTranslations()
    const { user, userData } = useUserData()

    const lastName = userData?.lastName
    const firstName = userData?.firstName
    const phone = userData?.phoneFormatted
    const canGetRecipientInfoFromUserData = !!user?.isAfgPhone

    const { countries } = useAddresses()

    const afghanistanPhoneValidation = countries?.find(
        (country) =>
            country?.countryCode === 'AFN' ||
            country?.countryCode === 'AF' ||
            country?.countryCode === 'AFG'
    )?.phoneValidation

    const { control, setValue, watch, setError, clearErrors } =
        useFormContext<AddRecipientInfoAPIProps>()
    const isRecipientMyself = watch('recipient.isRecipientMyself')

    const fillRecipientFromUserData = useCallback(() => {
        if (!canGetRecipientInfoFromUserData) return

        if (
            firstName ||
            (lastName && phone?.phoneNumber && phone?.phonePrefix)
        ) {
            setValue('recipient.isRecipientMyself', true)
            setValue(
                'recipient.name',
                `${firstName ?? ''} ${lastName ?? ''}`.trim()
            )
            setValue('recipient.phone', {
                phoneNumber: phone?.phoneNumber ?? '',
                phonePrefix: phone?.phonePrefix ?? '',
            })
        }
    }, [canGetRecipientInfoFromUserData, firstName, lastName, phone, setValue])

    const onFocusScroll = (e: React.FocusEvent<HTMLElement>) => {
        e.currentTarget.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
    }

    return (
        <div className="flex flex-col gap-2">
            <label className="flex items-center gap-2">
                <Checkbox
                    checked={!!isRecipientMyself}
                    disabled={!canGetRecipientInfoFromUserData}
                    onCheckedChange={(checked) => {
                        const isChecked = !!checked
                        setValue('recipient.isRecipientMyself', isChecked)
                        if (isChecked) fillRecipientFromUserData()
                    }}
                />
                <span className="text-grayscale-950">
                    {t('recipient-myself')}
                </span>
            </label>

            <div className="grid gap-4 lg:grid-cols-2">
                <Controller
                    control={control}
                    name="recipient.name"
                    rules={{ required: t('name-required') }}
                    render={({ field, fieldState: { error } }) => (
                        <InputWithActionButton
                            error={error?.message}
                            label={t('name')}
                            placeholder={t('name-placeholder')}
                            disabled={!!isRecipientMyself}
                            className={cn(
                                isRecipientMyself &&
                                    'bg-grayscale-50 text-grayscale-600'
                            )}
                            {...field}
                        />
                    )}
                />
                <Controller
                    control={control}
                    name="recipient.phone"
                    rules={{
                        required: t('phone-require'),
                        // validate: (value) => {
                        //     const rawValue = value?.trim() ?? ''
                        //     const normalizedValue = rawValue
                        //         .replace(/[۰-۹]/g, (d) =>
                        //             String(d.charCodeAt(0) - 1776)
                        //         )
                        //         .replace(/[٠-٩]/g, (d) =>
                        //             String(d.charCodeAt(0) - 1632)
                        //         )
                        //         .replace(/[\s-]/g, '')
                        //     const afghanistanPhoneRegex =
                        //         afghanistanPhoneValidation?.regex

                        //     if (!afghanistanPhoneRegex) return t('phone-valid')
                        //     return (
                        //         RegExp(afghanistanPhoneRegex).test(
                        //             normalizedValue
                        //         ) ||
                        //         (normalizedValue.startsWith('+93')
                        //             ? t('phone-valid')
                        //             : t('phone-valid-afghanistan'))
                        //     )
                        // },
                    }}
                    render={({ field, fieldState: { error } }) => (
                        <PhoneNumberInput
                            defaultPhonePrefix={
                                field.value?.phonePrefix || phone?.phonePrefix
                            }
                            value={field.value?.phoneNumber}
                            onChangeValue={(value) => {
                                field.onChange({
                                    phonePrefix: value?.country?.phonePrefix,
                                    phoneNumber: value?.number,
                                })
                            }}
                            onError={(err) => {
                                if (err)
                                    setError('recipient.phone', {
                                        message: err,
                                    })
                                else clearErrors('recipient.phone')
                            }}
                            error={error?.message}
                            label={t('phone-number')}
                            placeholder={`+93 ${afghanistanPhoneValidation?.placeHolder ?? '701234567'}`}
                            disabled={!!isRecipientMyself}
                            className={cn(
                                'my-1',
                                isRecipientMyself &&
                                    'bg-grayscale-50 text-grayscale-600'
                            )}
                            dir="ltr"
                            onBlur={() => {
                                field.onBlur()
                            }}
                            onFocus={onFocusScroll}
                        />
                    )}
                />
            </div>

            <Controller
                control={control}
                name="deliveryDescription"
                render={({ field }) => (
                    <div>
                        <span className="text-sm font-semibold text-grayscale-700">
                            {t('delivery-instructions')}
                        </span>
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
