'use client'
import { emailRegex, phoneNumberRegex } from '@/lib/regex'
import { cn } from '@/lib/utils'
import { checkUser, TypeOfAction, useSendOTP } from '@/queries/auth'
import { useMutation } from '@tanstack/react-query'
import { useTranslations } from 'next-intl'
import { type FC } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import { FormType } from '.'
import { InputWithActionButton } from '../form/inputWithActionButton'
import { Button } from '../ui/button'
import useParams, { ParamsEnum } from './hooks/useParams'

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

    const { param, setParamsFn } = useParams()

    const emailOrPhoneNumber = param(ParamsEnum.emailOrPhoneNumber) ?? ''

    const {
        data: sendCodeResult,
        isPending: sendingCode,
        mutate: sendCode,
    } = useSendOTP()

    const { isPending, mutate } = useMutation({
        mutationFn: checkUser,
        onSuccess: ({ result, success, snackbar }) => {
            if (!success) {
                setError('emailOrPhoneNumber', {
                    type: 'manual',
                    message: snackbar?.message,
                })
                return
            }
            setParamsFn({
                type: result?.available
                    ? TypeOfAction.SIGNIN
                    : TypeOfAction.SIGNUP,
            })

            if (result?.available && result.hasPassword) {
                setParamsFn({
                    ...result,
                    emailOrPhoneNumber: getValues('emailOrPhoneNumber'),
                    formType: FormType.enterPassword,
                })
                return
            }
            if (result?.needCaptcha) {
                setParamsFn({
                    ...result,
                    emailOrPhoneNumber: getValues('emailOrPhoneNumber'),
                    formType: FormType.captchaCode,
                })
                return
            }

            if (result?.available) {
                setParamsFn({
                    ...result,
                    emailOrPhoneNumber: getValues('emailOrPhoneNumber'),
                    formType: FormType.getVerificationCode,
                })
                sendCode({
                    emailOrPhoneNumber: getValues('emailOrPhoneNumber'),
                })
                return
            }

            setParamsFn({
                ...result,
                emailOrPhoneNumber: getValues('emailOrPhoneNumber'),
                formType: FormType.getVerificationCode,
            })
            sendCode({ emailOrPhoneNumber: getValues('emailOrPhoneNumber') })
            return
        },
    })

    const onSubmit: SubmitHandler<IFormInput> = async (data) => {
        mutate({ emailOrPhoneNumber: data.emailOrPhoneNumber })
    }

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
                    className="direction-alternate-reverse"
                    autoFocus
                    style={{ direction: 'ltr' }}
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
