'use client'
import useQueryParams from '@/hooks/useQueryParams'
import { emailRegex, phoneNumberRegex } from '@/lib/regex'
import { cn } from '@/lib/utils'
import { checkUser, sendOTP, typeOfAction } from '@/queries/auth'
import { useMutation } from '@tanstack/react-query'
import { useTranslations } from 'next-intl'
import { useEffect, type FC } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import { FormType } from '.'
import { InputWithActionButton } from '../form/inputWithActionButton'
import { Button } from '../ui/button'

interface GetNumberOrEmailFormProps {
    className?: string
}

interface IFormInput {
    emailOrPhoneNumber: string
}

const GetNumberOrEmailForm: FC<GetNumberOrEmailFormProps> = ({ className }) => {
    const t = useTranslations()
    const translateAuth = useTranslations('auth')

    const {
        register,
        getValues,
        setError,
        handleSubmit,
        formState: { errors },
    } = useForm<IFormInput>()
    const { setParam, param } = useQueryParams()

    const emailOrPhoneNumber = param('emailOrPhoneNumber')

    const sendOTPCode = useMutation({
        mutationFn: (data: IFormInput) =>
            sendOTP(data)
                .then((data) => {
                    setParam([
                        { name: 'form', value: FormType.getVerificationCode },
                        {
                            name: 'emailOrPhoneNumber',
                            value: emailOrPhoneNumber || '',
                        },
                    ])
                })
                .catch((err) => {
                    setError('emailOrPhoneNumber', {
                        type: 'manual',
                        message: err.message,
                    })
                }),
    })

    const { data, error, isSuccess, isPending, mutate } = useMutation({
        mutationFn: ({
            emailOrPhoneNumber,
        }: {
            emailOrPhoneNumber: string
        }) => {
            return checkUser({ emailOrPhoneNumber })
        },
        onSuccess: (data) => {
            if (
                data?.result?.available === false &&
                !data?.result?.needCaptcha
            ) {
                sendOTPCode.mutate({
                    emailOrPhoneNumber: getValues('emailOrPhoneNumber'),
                })
            }
        },
    })

    const onSubmit: SubmitHandler<IFormInput> = async (data) => {
        mutate({ emailOrPhoneNumber: data.emailOrPhoneNumber })
    }

    useEffect(() => {
        if (isSuccess && data.success && data.result) {
            if (data.result.available === false || !data?.result?.hasPassword) {
                setParam([
                    { name: 'captcha', value: data?.result?.needCaptcha },
                    {
                        name: 'form',
                        value: data?.result?.needCaptcha
                            ? FormType.captchaCode
                            : FormType.getVerificationCode,
                    },
                    {
                        name: 'emailOrPhoneNumber',
                        value: getValues('emailOrPhoneNumber'),
                    },
                    {
                        name: 'type',
                        value: data.result.available
                            ? typeOfAction.SIGNIN
                            : typeOfAction.SIGNUP,
                    },
                ])
            } else {
                setParam([
                    { name: 'captcha', value: data?.result?.needCaptcha },
                    {
                        name: 'emailOrPhoneNumber',
                        value: getValues('emailOrPhoneNumber'),
                    },
                    { name: 'form', value: FormType.enterPassword },
                ])
            }
        }
        if (data?.snackbar?.message)
            setError('emailOrPhoneNumber', { message: data?.snackbar?.message })
    }, [isSuccess, data, error, isPending])

    const validateInput = (value: string) => {
        if (!value) return translateAuth('message-email-required')
        if (emailRegex.test(value) || phoneNumberRegex.test(value)) return true
        return translateAuth('message-email-valid')
    }

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className={cn(
                'flex flex-col items-start justify-center gap-4',
                className
            )}
        >
            <span className="text-3xl font-bold">{translateAuth('title')}</span>
            <span className="text-lg font-normal text-[#4B737E]">
                {translateAuth('description')}
            </span>
            <div className="flex w-full flex-col">
                <InputWithActionButton
                    defaultValue={emailOrPhoneNumber || ''}
                    placeholder="test@gmail.com"
                    label={translateAuth('label')}
                    autoFocus
                    {...register('emailOrPhoneNumber', {
                        validate: validateInput,
                    })}
                />
                {errors.emailOrPhoneNumber && (
                    <span className="text-red-500">
                        {errors.emailOrPhoneNumber.message}
                    </span>
                )}
            </div>
            <Button
                disabled={isPending}
                type="submit"
                className="float-right h-12 w-full rounded-[0.75rem] bg-primary-600 px-3 py-5 text-base font-semibold text-[#fff] lg:h-fit lg:px-7 lg:py-4 lg:text-lg"
            >
                {t('sign-in')}
            </Button>
        </form>
    )
}
export default GetNumberOrEmailForm
