'use client'
import { useState } from 'react'
import { Input } from '@/components/form'
import { InputNumber } from '@/components/form/inputNumber'
import SelectForm from '@/components/form/select'
import { SelectItem } from '@/components/ui/select'
import { cn } from '@/lib/utils'
import { useMutation, useQuery } from '@tanstack/react-query'
import { Controller, useForm } from 'react-hook-form'
import {
    sellerRegisterApi,
    sellerRegisterApiType,
    sellerWorkScopesApi,
} from '../_api'
import { useTranslations } from 'next-intl'
import RegisterSuccess from './RegisterSuccess'
import { toast } from 'react-toastify'
import { PhoneNumberInput } from '@/components/form/phoneNumberInput'

type Props = {
    onClose?: () => void
}

export default function RegisterForm({ onClose }: Props) {
    const t = useTranslations()
    const formMethod = useForm()
    const [phoneParts, setPhoneParts] = useState<{
        prefix?: string
        number?: string
    }>({})

    const sellerRegister = useMutation({
        mutationKey: ['seller-register'],
        mutationFn: sellerRegisterApi,
    })

    const sellerWorkScopes = useQuery({
        queryKey: ['seller-work-scopes'],
        queryFn: sellerWorkScopesApi,
    })

    const formSubmit = (data: any, e: any) => {
        e.preventDefault()
        const { name, phone, workScope } = data as sellerRegisterApiType

        sellerRegister.mutateAsync(
            { name, phone, workScope },
            {
                onSuccess: (res) => {
                    if (res.success) onClose?.()

                    toast[res.success ? 'success' : 'warning'](
                        res?.snackbar?.message
                    )
                },
            }
        )
    }

    const Label = ({ title, error }: { title: string; error?: string }) => (
        <span className={cn('text-xs', error ? 'text-error-500' : '')}>
            {title}
        </span>
    )

    if (sellerRegister?.data?.success) return <RegisterSuccess />

    return (
        <form
            onSubmit={formMethod?.handleSubmit(formSubmit)}
            className="space-y-7"
        >
            <Controller
                control={formMethod?.control}
                name="phone"
                render={({ field, fieldState }) => (
                    <PhoneNumberInput
                        label={t('seller-onboarding-phone-label')}
                        style={{ direction: 'ltr' }}
                        error={fieldState.error?.message}
                        value={phoneParts.number ?? ''}
                        defaultPhonePrefix={phoneParts.prefix}
                        onChangeValue={(e) => {
                            setPhoneParts({
                                prefix: e.country?.phonePrefix,
                                number: e.number,
                            })
                            field.onChange(
                                `${e.country?.phonePrefix}${e.number}`
                            )
                        }}
                        onError={(err) => {
                            if (err)
                                formMethod.setError('phone', {
                                    message: err,
                                })
                            else formMethod.clearErrors('phone')
                        }}
                        classNameLabel={`text-xs ${
                            fieldState.error?.message ? 'text-error-500' : ''
                        }`}
                        classNameError={`text-sm ${
                            fieldState.error?.message ? '!text-error-500' : ''
                        }`}
                        classNameInput={
                            fieldState.error?.message ? '!border-error-500' : ''
                        }
                    />
                )}
                rules={{ required: t('seller-onboarding-phone-required') }}
            />
            <Controller
                control={formMethod?.control}
                name="name"
                render={({ field, fieldState }) => (
                    <Input
                        label={
                            <Label
                                title={t('seller-onboarding-fullname-label')}
                                error={fieldState.error?.message}
                            />
                        }
                        {...field}
                        placeholder={t(
                            'seller-onboarding-fullname-placeholder'
                        )}
                        error={fieldState.error?.message}
                        className={
                            fieldState.error?.message ? 'border-error-500' : ''
                        }
                    />
                )}
                rules={{ required: t('seller-onboarding-fullname-required') }}
            />
            <Controller
                control={formMethod?.control}
                name="workScope"
                render={({ field, fieldState }) => (
                    <SelectForm
                        label={
                            <Label
                                title={t('seller-onboarding-field-label')}
                                error={fieldState.error?.message}
                            />
                        }
                        error={fieldState.error?.message}
                        onValueChange={field.onChange}
                        placeholder={t('seller-onboarding-field-placeholder')}
                    >
                        {sellerWorkScopes?.data?.result?.map((work) => (
                            <SelectItem key={work?.value} value={work.value}>
                                {work.name}
                            </SelectItem>
                        ))}
                    </SelectForm>
                )}
                rules={{ required: t('seller-onboarding-field-required') }}
            />
            <button
                type="submit"
                className={cn(
                    'w-full rounded-xl bg-[#22252B] px-4 py-2 font-medium text-white',
                    sellerRegister?.isPending ? 'opacity-70' : ''
                )}
                disabled={sellerRegister?.isPending}
            >
                {t('register')}
            </button>
        </form>
    )
}
