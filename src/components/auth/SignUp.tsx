'use client'

import { cn } from '@/lib/utils'
import { checkUser, TypeOfAction, UserAgeRangeEnum } from '@/queries/auth'
import { useSendOTP } from '@/queries/auth/sendOTP'
import { useMutation } from '@tanstack/react-query'

import { useTranslations } from 'next-intl'
import { useState, type FC } from 'react'
import { Controller, SubmitHandler, useForm } from 'react-hook-form'

import { InputWithActionButton } from '../form/inputWithActionButton'
import { PhoneNumberInput } from '../form/phoneNumberInput'

import useDir from '@/hooks/useDir'
import {
    usePersonNameValidationMessages,
    validatePersonName,
} from '@/lib/validatePersonName'
import { Button } from '../ui/button'
import { Label } from '../ui/label'
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '../ui/select'
import { FormType } from './AuthModal'
import Description from './components/Description'
import PasswordFields, {
    passwordValidationRules,
} from './components/PasswordFields'
import { useSignupPassword } from './components/SignupPasswordContext'
import TitlePage from './components/TitlePage'
import useParams from './hooks/useParams'

interface SignUpProps {
    className?: string
}
interface IFormInput {
    emailOrPhoneNumber: string
    firstName: string
    lastName: string
    birthDate: string
    ageRange: UserAgeRangeEnum
    newPassword: string
    confirmPassword: string
    type: TypeOfAction
}

const SignUp: FC<SignUpProps> = ({ className }) => {
    const t = useTranslations()
    const personNameMessages = usePersonNameValidationMessages()
    const dir = useDir()
    const { setPassword } = useSignupPassword()

    // const today = new Date()
    // const minAge = today.getFullYear() - 100
    // const maxAge = today.getFullYear() - 13

    const {
        control,
        setValue,
        register,
        setError,
        clearErrors,
        watch,
        handleSubmit,
        formState: { errors, isValid },
    } = useForm<IFormInput>({
        mode: 'onChange',
    })

    const [phoneParts, setPhoneParts] = useState<{
        prefix?: string
        number?: string
    }>({})

    const { setParamsFn } = useParams()

    const {
        isPending: sendingCode,
        mutateAsync: sendCode,
    } = useSendOTP()

    const { isPending, mutate } = useMutation({
        mutationFn: ({ emailOrPhoneNumber }: IFormInput) =>
            checkUser({ emailOrPhoneNumber }),
        onSuccess: async ({ result, success, snackbar }, submittedData) => {
            if (!success) {
                setError('emailOrPhoneNumber', {
                    type: 'manual',
                    message: snackbar?.message,
                })
            } else if (result?.available === true) {
                setError('emailOrPhoneNumber', {
                    type: 'manual',
                    message: t('user-exist'),
                })
            } else if (result?.needCaptcha) {
                setParamsFn({
                    ...result,
                    lastName: submittedData.lastName,
                    firstName: submittedData.firstName,
                    // birthDate: format(getValues('birthDate'), 'yyyy-MM-dd'),
                    emailOrPhoneNumber: submittedData.emailOrPhoneNumber,
                    ageRange: submittedData.ageRange,
                    formType: FormType.captchaCode,
                    type: TypeOfAction.SIGNUP,
                })
            } else {
                try {
                    const sendCodeResult = await sendCode({
                        emailOrPhoneNumber: submittedData.emailOrPhoneNumber,
                    })

                    if (sendCodeResult?.success === true) {
                        setParamsFn({
                            type: TypeOfAction.SIGNUP,
                            lastName: submittedData.lastName,
                            firstName: submittedData.firstName,
                            // birthDate: format(getValues('birthDate'), 'yyyy-MM-dd'),
                            emailOrPhoneNumber:
                                submittedData.emailOrPhoneNumber,
                            ageRange: submittedData.ageRange,
                            formType: FormType.getVerificationCode,
                            codeTime: sendCodeResult?.result?.ts,
                            ttl: sendCodeResult?.result?.ttl,
                            message: sendCodeResult?.result?.message,
                        })

                        return
                    }

                    setError('emailOrPhoneNumber', {
                        type: 'manual',
                        message:
                            sendCodeResult?.snackbar?.message ||
                            t('message-wrong'),
                    })
                } catch (err: any) {
                    setError('emailOrPhoneNumber', {
                        type: 'manual',
                        message: err?.message || t('message-wrong'),
                    })
                }
            }
        },
        onError: (err: any) => {
            setError('emailOrPhoneNumber', {
                type: 'manual',
                message: err?.message || t('message-wrong'),
            })
        },
    })

    const onSubmit: SubmitHandler<IFormInput> = async (data) => {
        setPassword(data.newPassword)
        mutate(data)
    }

    const newPassword = watch('newPassword') ?? ''

    return (
        <form
            className={cn(
                'relative flex h-full flex-col items-start justify-start gap-2',
                className
            )}
        >
            <TitlePage title={t('create-an-account')} className='m-0' />
            <Description
                description={t('fill-in-your-details-to-set-up-your-account')}
            />
            <InputWithActionButton
                defaultValue={''}
                placeholder={t('first-name')}
                label={t('first-name')}
                className="direction-alternate-reverse"
                autoFocus
                {...register('firstName', {
                    required: {
                        message: t('ThisFieldIsRequired'),
                        value: true,
                    },
                    validate: (v) =>
                        validatePersonName(v, personNameMessages),
                })}
                error={errors?.firstName?.message}
            />
            <InputWithActionButton
                defaultValue={''}
                placeholder={t('last-name')}
                label={t('last-name')}
                className="direction-alternate-reverse"
                {...register('lastName', {
                    required: {
                        message: t('ThisFieldIsRequired'),
                        value: true,
                    },
                    validate: (v) =>
                        validatePersonName(v, personNameMessages),
                })}
                error={errors?.lastName?.message}
            />
            <PhoneNumberInput
                label={t('phone-number')}
                selectIconClassName="text-black opacity-100"
                style={{ direction: 'ltr' }}
                value={phoneParts.number ?? ''}
                defaultPhonePrefix={phoneParts.prefix}
                {...register('emailOrPhoneNumber', {
                    required: {
                        message: t('ThisFieldIsRequired'),
                        value: true,
                    },
                })}
                onChangeValue={(e) => {
                    setError('emailOrPhoneNumber', { message: '' })
                    setPhoneParts({
                        prefix: e.country?.phonePrefix,
                        number: e.number,
                    })
                    setValue(
                        'emailOrPhoneNumber',
                        `${e.country?.phonePrefix}${e.number}`,
                        { shouldValidate: true }
                    )
                }}
                onError={(err) => {
                    if (err)
                        setError('emailOrPhoneNumber', { message: err })
                    else clearErrors('emailOrPhoneNumber')
                }}
                error={errors?.emailOrPhoneNumber?.message}
            />
            {/* <Controller
                rules={{
                    required: {
                        message: t('ThisFieldIsRequired'),
                        value: true,
                    },
                }}
                control={control}
                render={({
                    field: { onChange, value },
                    formState: { errors },
                }) => (
                    <FaEnDatePicker
                        label={t('select-date-of-birth')}
                        lang={(locale as keyof CalendarLocale) ?? 'fa-AF'}
                        onChange={(e) => onChange(e)}
                        value={value}
                        maxDate={`${maxAge}-12-31`}
                        minDate={`${minAge}-01-01`}
                        error={errors?.birthDate?.message}
                    />
                )}
                name="birthDate"
            /> */}
            <Controller
                name="ageRange"
                control={control}
                render={({ field: { onChange, value } }) => (
                    <div className="-mt-1 w-full text-grayscale-950">
                        <Label>{t('age-range-optional')}</Label>
                        <Select
                            value={value}
                            onValueChange={onChange}
                            dir={dir}
                        >
                            <SelectTrigger className="w-full" iconClassName="text-black opacity-100">
                                <SelectValue placeholder={t('select-range')} />
                            </SelectTrigger>
                            <SelectContent className="!z-[100]">
                                <SelectGroup>
                                    {Object.values(UserAgeRangeEnum).map(
                                        (v) => (
                                            <SelectItem
                                                key={v}
                                                value={v}
                                                className="text-grayscale-950"
                                            >
                                                {v} {t('year')}
                                            </SelectItem>
                                        )
                                    )}
                                </SelectGroup>
                            </SelectContent>
                        </Select>
                    </div>
                )}
            />

            <PasswordFields
                newPassword={newPassword}
                newPasswordProps={register(
                    'newPassword',
                    passwordValidationRules(t)
                )}
                confirmPasswordProps={register('confirmPassword', {
                    deps: ['newPassword'],
                    required: t('password-required'),
                    validate: (value) =>
                        value === (watch('newPassword') ?? '') ||
                        t('password-match'),
                })}
                newPasswordError={errors.newPassword?.message}
                confirmPasswordError={errors.confirmPassword?.message}
            />

            <Button
                loading={isPending || sendingCode}
                disabled={!isValid || isPending || sendingCode}
                onClick={handleSubmit(onSubmit)}
                type="button"
                className="float-right mt-4 h-10 w-full rounded-[0.75rem] bg-primary-600 px-3 text-base font-semibold text-[#fff] lg:h-fit lg:px-7 lg:text-lg"
            >
                {t('sign-up')}
            </Button>

            <span className="flex w-full flex-row items-center justify-center text-lg text-grayscale-700">
                <span className="">{t('already-have-an-account?')}</span>
                <Button
                    onClick={() =>
                        setParamsFn({ formType: FormType.getUserName })
                    }
                    type="button"
                    variant="ghost"
                    className="p-1 font-bold text-primary-600 underline"
                >
                    {t('sign-in')}
                </Button>
            </span>
        </form>
    )
}
export default SignUp
