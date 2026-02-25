'use client'
import { useEffect, type FC } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'

import { InputWithActionButton } from '@/components/form/inputWithActionButton'
import { Button } from '@/components/ui/button'
import useQueryParams from '@/hooks/useQueryParams'
import { phoneNumberRegex } from '@/lib/regex'
import { cn } from '@/lib/utils'
import { userCheck } from '@/queries/user/getUserData'
import useUserData from '@/queries/user/useUserData'
import { useMutation } from '@tanstack/react-query'
import { CallCalling } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { FormType } from '.'
import useResponsive from '@/lib/useResponsive'

interface GetPhoneNumberFormProps {
    className?: string
}

interface IFormInput {
    PhoneNumber: string
}

const GetPhoneNumberForm: FC<GetPhoneNumberFormProps> = ({ className }) => {
    const t = useTranslations()
    const { isDesktop } = useResponsive()
    const { user: userData } = useUserData()
    const {
        register,
        getValues,
        handleSubmit,
        setValue,
        formState: { errors },
        setError,
        watch,
    } = useForm<IFormInput>()
    const { setParam } = useQueryParams()

    useEffect(() => {
        if (userData && userData?.user?.phone) {
            setValue('PhoneNumber', userData?.user?.phone)
        }
    }, [userData])

    const { data, error, isSuccess, isPending, mutate } = useMutation({
        mutationFn: ({
            emailOrPhoneNumber,
        }: {
            emailOrPhoneNumber: string
        }) => {
            return userCheck({ emailOrPhoneNumber })
        },
    })

    const onSubmit: SubmitHandler<IFormInput> = async (data) => {
        mutate({ emailOrPhoneNumber: data.PhoneNumber })
    }

    useEffect(() => {
        if (isSuccess && data?.success) {
            data?.result?.available === false
                ? setParam([
                      { name: 'form', value: FormType.captchaCode },
                      {
                          name: 'PhoneNumber',
                          value: getValues('PhoneNumber'),
                      },
                  ])
                : setError('PhoneNumber', {
                      message: t('phone-used'),
                  })
        }

        if (data?.snackbar?.message)
            setError('PhoneNumber', { message: data?.snackbar?.message })
    }, [isSuccess, data, error, isPending])

    const validateInput = (value: string) => {
        if (!value) return t('message-email-required')
        if (phoneNumberRegex.test(value)) return true
        return t('phone-valid')
    }

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className={cn('flex w-full flex-col gap-6 md:max-w-md max-md:h-full', className)}
        >
            {isDesktop && (<div>
                <p className="text-lg font-semibold text-grayscale-950">
                    {t('edit-phone-number')}
                </p>
                <p className="text-sm font-medium text-grayscale-700">
                    {t('edit-description')}
                </p>
            </div>)}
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
            <Button
                disabled={isPending || !watch('PhoneNumber')}
                type="submit"
                variant="default"
                className="w-full rounded-xl max-md:mt-auto"
            >
                {t('get-code')}
            </Button>
        </form>
    )
}
export default GetPhoneNumberForm
