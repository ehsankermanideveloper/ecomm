'use client'

import { useEffect, type FC } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'

import { InputWithActionButton } from '@/components/form/inputWithActionButton'
import { Button } from '@/components/ui/button'
import { phoneNumberRegex } from '@/lib/regex'
import { cn } from '@/lib/utils'
import { CallCalling } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import useResponsive from '@/lib/useResponsive'

interface GetPhoneNumberFormProps {
    className?: string
    onSubmit?: (phone: string) => void
    isLoading?: boolean
    handleClose?: () => void
}

interface IFormInput {
    PhoneNumber: string
}

const GetPhoneNumberForm: FC<GetPhoneNumberFormProps> = ({
    className,
    onSubmit,
    isLoading = false,
    handleClose,
}) => {
    const t = useTranslations()
    const { isDesktop } = useResponsive()
    const {
        register,
        handleSubmit,
        formState: { errors },
        watch,
    } = useForm<IFormInput>()

    const onFormSubmit: SubmitHandler<IFormInput> = (data) => {
        onSubmit?.(data.PhoneNumber)
    }

    const validateInput = (value: string) => {
        if (!value) return t('message-email-required')
        if (phoneNumberRegex.test(value)) return true
        return t('phone-valid')
    }

    return (
        <form
            onSubmit={handleSubmit(onFormSubmit)}
            className={cn(
                'flex w-full flex-col gap-6 max-md:h-full md:max-w-md',
                className
            )}
        >
            {isDesktop && (
                <div>
                    <p className="text-lg font-semibold text-grayscale-950">
                        {t('enter-new-phone-number')}
                    </p>
                    <p className="text-sm font-medium text-grayscale-700">
                        {t('we-will-send-verification-code')}
                    </p>
                </div>
            )}
            <div className="flex w-full flex-col">
                <InputWithActionButton
                    className="w-full [&_input]:text-start"
                    placeholder={t('phone-number')}
                    label={t('phone-number')}
                    autoFocus
                    {...register('PhoneNumber', {
                        validate: validateInput,
                    })}
                    icon={<CallCalling size={20} variant="Outline" />}
                    dir="ltr"
                />
                {errors.PhoneNumber && (
                    <span className="text-red-500">
                        {errors.PhoneNumber.message}
                    </span>
                )}
            </div>

            <div className="flex flex-col gap-3">
                <Button
                    disabled={isLoading || !watch('PhoneNumber')}
                    type="submit"
                    variant="default"
                    className="w-full rounded-xl max-md:mt-auto"
                >
                    {isLoading ? t('loading') : t('get-code')}
                </Button>

                <Button
                    type="button"
                    variant="secondary"
                    className="w-full rounded-xl"
                    onClick={handleClose}
                >
                    {t('cancel')}
                </Button>
            </div>
        </form>
    )
}

export default GetPhoneNumberForm
