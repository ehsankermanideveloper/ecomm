'use client'

import type { FC } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

import { InputWithActionButton } from '@/components/form/inputWithActionButton'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form'
import { phoneNumberRegex } from '@/lib/regex'
import { cn } from '@/lib/utils'
import { useTranslations } from 'next-intl'
import useResponsive from '@/lib/useResponsive'
import type { ContactType } from './types'

interface GetPhoneNumberFormProps {
    className?: string
    /** 'phone' or 'email' – which contact type to edit */
    contactType?: ContactType
    onSubmit?: (value: string) => void
    isLoading?: boolean
    handleClose?: () => void
}

interface IFormInputPhone {
    PhoneNumber: string
}

const GetPhoneNumberForm: FC<GetPhoneNumberFormProps> = ({
    className,
    contactType = 'phone',
    onSubmit,
    isLoading = false,
}) => {
    const t = useTranslations()
    const { isDesktop } = useResponsive()

    const phoneForm = useForm<IFormInputPhone>({
        defaultValues: { PhoneNumber: '' },
    })

    const onFormSubmit: SubmitHandler<IFormInputPhone> = (data) => {
        onSubmit?.(data.PhoneNumber)
    }

    const validatePhone = (value: string) => {
        if (!value) return t('message-email-required')
        if (phoneNumberRegex.test(value)) return true
        return t('phone-valid')
    }

    const emailSchema = z.object({
        email: z
            .string()
            .min(1, { message: t('message-email-required') })
            .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, t('message-email-valid')),
    })

    const emailForm = useForm<z.infer<typeof emailSchema>>({
        resolver: zodResolver(emailSchema),
        defaultValues: { email: '' },
    })

    const titleKey =
        contactType === 'email' ? 'enter-new-email' : 'enter-new-phone-number'
    const descriptionKey = 'we-will-send-verification-code'

    if (contactType === 'email') {
        return (
            <Form {...emailForm}>
                <form
                    onSubmit={emailForm.handleSubmit((data) =>
                        onSubmit?.(data.email)
                    )}
                    className={cn(
                        'flex w-full flex-col gap-6 max-md:h-full md:max-w-md',
                        className
                    )}
                >
                    {isDesktop && (
                        <div>
                            <p className="text-lg font-semibold text-grayscale-950">
                                {t(titleKey)}
                            </p>
                            <p className="text-sm font-medium text-grayscale-700">
                                {t(descriptionKey)}
                            </p>
                        </div>
                    )}
                    <FormField
                        control={emailForm.control}
                        name="email"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>{t('email')}</FormLabel>
                                <FormControl>
                                    <Input
                                        {...field}
                                        className="peer ltr:pr-10 rtl:pl-10"
                                        style={{ direction: 'ltr' }}
                                        placeholder="someone@example.com"
                                        autoFocus
                                        type="email"
                                        inputMode="email"
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <Button
                        disabled={
                            isLoading || !emailForm.watch('email')
                        }
                        type="submit"
                        variant="default"
                        className="w-full rounded-xl max-md:mt-auto"
                    >
                        {isLoading ? t('loading') : t('get-code')}
                    </Button>
                </form>
            </Form>
        )
    }

    return (
        <form
            onSubmit={phoneForm.handleSubmit(onFormSubmit)}
            className={cn(
                'flex w-full flex-col gap-6 max-md:h-full md:max-w-md',
                className
            )}
        >
            {isDesktop && (
                <div>
                    <p className="text-lg font-semibold text-grayscale-950">
                        {t(titleKey)}
                    </p>
                    <p className="text-sm font-medium text-grayscale-700">
                        {t(descriptionKey)}
                    </p>
                </div>
            )}
            <div className="flex w-full flex-col">
                <InputWithActionButton
                    className="w-full [&_input]:text-start"
                    placeholder={t('enter-new-phone-number-placeholder')}
                    label={t('enter-new-phone-number')}
                    autoFocus
                    {...phoneForm.register('PhoneNumber', {
                        validate: validatePhone,
                    })}
                />
                {phoneForm.formState.errors.PhoneNumber && (
                    <span className="text-red-500">
                        {phoneForm.formState.errors.PhoneNumber.message}
                    </span>
                )}
            </div>

            <div className="flex flex-col gap-3">
                <Button
                    disabled={
                        isLoading || !phoneForm.watch('PhoneNumber')
                    }
                    type="submit"
                    variant="default"
                    className="w-full rounded-xl max-md:mt-auto"
                >
                    {isLoading ? t('loading') : t('get-code')}
                </Button>
            </div>
        </form>
    )
}

export default GetPhoneNumberForm
