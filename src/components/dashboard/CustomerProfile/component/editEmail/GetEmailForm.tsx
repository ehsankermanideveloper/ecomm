'use client'
import { useEffect, type FC } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'

import { InputWithActionButton } from '@/components/form/inputWithActionButton'
import { Button } from '@/components/ui/button'
import useQueryParams from '@/hooks/useQueryParams'
import { emailRegex } from '@/lib/regex'
import { cn } from '@/lib/utils'
import { userCheck } from '@/queries/user/getUserData'
import useUserData from '@/queries/user/useUserData'
import { useMutation } from '@tanstack/react-query'
import { Sms } from 'iconsax-react'
import { useTranslations } from 'next-intl'

import useParams from '@/components/auth/hooks/useParams'
import { FormType } from '@/components/auth/AuthModal'
import { sendOTP } from '@/queries/auth'

interface GetPhoneNumberFormProps {
    className?: string
}

interface IFormInput {
    email: string
}

const GetEmailForm: FC<GetPhoneNumberFormProps> = ({ className }) => {
    const t = useTranslations()
    const { user: userData } = useUserData()
    const { setParamsFn } = useParams()
    const {
        register,
        getValues,
        handleSubmit,
        formState: { errors },
        setError,
        setValue,
    } = useForm<IFormInput>()

    useEffect(() => {
        if (userData && userData?.user?.email) {
            setValue('email', userData?.user?.email)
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

    const sendOTPCode = useMutation({
        mutationFn: sendOTP,
    })

    const onSubmit: SubmitHandler<IFormInput> = (data, e) => {
        e?.preventDefault()

        mutate({ emailOrPhoneNumber: data.email })
    }

    useEffect(() => {
        if (
            isSuccess &&
            data?.success &&
            data?.result?.available === false &&
            data?.result?.needCaptcha === true
        ) {
            setParamsFn({
                emailOrPhoneNumber: getValues('email'),
                formType: FormType.captchaCode,
            })
        } else if (
            isSuccess &&
            data?.success &&
            data?.result?.available === false &&
            data?.result?.needCaptcha === false
        ) {
            sendOTPCode.mutate({
                emailOrPhoneNumber: getValues('email'),
                otpRequired: true,
            })
            setParamsFn({
                emailOrPhoneNumber: getValues('email'),
                formType: FormType.getVerificationCode,
            })
        } else if (
            isSuccess &&
            data?.success &&
            data?.result?.available === true
        ) {
            setError('email', {
                message: t('email-used'),
            })
        }
        if (data?.snackbar?.message)
            setError('email', { message: data?.snackbar?.message })
    }, [isSuccess, data, error, isPending])

    const validateInput = (value: string) => {
        if (!value) return t('message-email-required')
        if (emailRegex.test(value)) return true
        return t('message-email-valid')
    }

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className={cn('flex w-full flex-col gap-6 md:max-w-md', className)}
        >
            <div>
                <p className="text-lg font-semibold text-grayscale-950">
                    {t('edit-email')}
                </p>
                <p className="text-sm font-medium text-grayscale-700">
                    {t('edit-description')}
                </p>
            </div>

            <div className="flex w-full flex-col">
                <InputWithActionButton
                    className="w-full"
                    style={{ direction: 'ltr' }}
                    placeholder="someone@example.com"
                    label={t('email')}
                    autoFocus
                    {...register('email', {
                        validate: validateInput,
                    })}
                    icon={<Sms size={20} variant="Outline" />}
                />
                {errors.email && (
                    <span className="text-red-500">{errors.email.message}</span>
                )}
            </div>
            <div>
                <Button
                    disabled={isPending}
                    type="submit"
                    variant="default"
                    className="rounded-xl"
                >
                    {t('get-code')}
                </Button>
            </div>
        </form>
    )
}
export default GetEmailForm
