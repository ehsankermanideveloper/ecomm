'use client'
import { cn } from '@/lib/utils'
import { useTranslations } from 'next-intl'
import { useEffect, type FC } from 'react'
import { Controller, SubmitHandler, useForm } from 'react-hook-form'
import { InputWithActionButton } from '../form/inputWithActionButton'
import { Button } from '../ui/button'
import useParams, { ParamsEnum } from './hooks/useParams'

import { emailRegex } from '@/lib/regex'
import {
    usePersonNameValidationMessages,
    validatePersonName,
} from '@/lib/validatePersonName'
import { TypeOfAction, UserAgeRangeEnum } from '@/queries/auth'
import { signupAPI } from '@/queries/auth/SignUp'
import { Response } from '@/queries/types'
import { login } from '@/redux/auth/authSlice'
import { useAppDispatch } from '@/redux/store'
import { useMutation } from '@tanstack/react-query'
import { useParams as useParamsNext } from 'next/navigation'
import { toast } from 'react-toastify'
import { CalendarLocale } from '../form/datePicker/CalendarLocale'
import FaEnDatePicker from '../form/datePicker/DariDatePicker'
import useShowModal from '../ShowModalWithRedux/useShowModal'
import { FormType } from './AuthModal'
import Description from './components/Description'
import PasswordFields, {
    passwordValidationRules,
} from './components/PasswordFields'
import TitlePage from './components/TitlePage'
import { useTokenRedirect } from './components/useTokenredirect'
import { InputType } from './VerifyEmailOrMobile'
import { Label } from '../ui/label'
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '../ui/select'
import useDir from '@/hooks/useDir'
import { jwtDecode } from 'jwt-decode'

interface SignupWithEmailFieldProps {
    className?: string
}
interface IFormInput {
    email?: string
    firstName: string
    lastName: string
    birthDate?: string
    ageRange?: string
    newPassword: string
    confirmPassword: string
    type: TypeOfAction
}

const SignupWithEmailField: FC<SignupWithEmailFieldProps> = ({ className }) => {
    const t = useTranslations()
    const personNameMessages = usePersonNameValidationMessages()
    const { setModal } = useShowModal()
    const dir = useDir()
    const dispatch = useAppDispatch()
    const { param, setParamsFn, clearParams } = useParams()
    const token = param(ParamsEnum.token) as string
    const requestTime = param(ParamsEnum.requestTime) as string

    const today = new Date()
    const minAge = today.getFullYear() - 100
    const maxAge = today.getFullYear() - 13

    const {
        control,
        register,
        getValues,
        watch,
        handleSubmit,
        formState: { errors, isValid },
    } = useForm<IFormInput>({
        mode: 'onChange',
    })

    // useTokenRedirect(token)

    const { data, mutate, isPending } = useMutation({
        mutationFn: signupAPI,
        onError: (err: Response<null>) => {
            let errorMessage = 'An unexpected error occurred'

            if (err.snackbar?.message) {
                errorMessage = err.snackbar?.message
            }

            toast.error(errorMessage)
        },
        onSuccess: async (data) => {
            setTimeout(() => {
                if (!data.success) toast.error(data?.snackbar?.message)
                if (data.result?.accessToken && data.result?.refreshToken) {
                    dispatch(login(data?.result))
                    clearParams()
                    if ((getValues('email') ?? '').length > 3)
                        setParamsFn({
                            emailOrPhoneNumber: getValues('email'),
                            typeOfUserName: InputType.VerifyEmail,
                            ttl: data?.result?.ttl ?? 120,
                            formType: FormType.verifyEmail,
                        })
                    else
                        setParamsFn({
                            formType: FormType.welcome,
                        })
                    setModal('auth')
                }
            }, 200)
        },
    })

    const onSubmit: SubmitHandler<IFormInput> = async ({
        birthDate,
        firstName,
        lastName,
        type,
        email,
        ageRange,
        newPassword,
    }) => {
        const payload = {
            birthDate,
            firstName: firstName.trim(),
            lastName: lastName.trim(),
            token,
            ageRange,
            password: newPassword,
        }
        if (token && (!email || email?.length === 0)) mutate(payload)
        else if (token && email) mutate({ ...payload, email })
    }

    const validateInput = (value?: string) => {
        if (value?.length === 0) return true
        if (value && emailRegex.test(value)) return true
        return t('message-email-valid')
    }
    const newPassword = watch('newPassword') ?? ''

    return (
        <form
            className={cn(
                'flex h-full flex-col items-start justify-start gap-2',
                className
            )}
        >
            <div className="flex flex-col justify-start gap-2">
                <TitlePage title={t('create-an-account')} className='m-0' />
                <Description
                    description={t(
                        'fill-in-your-details-to-set-up-your-account'
                    )}
                />
            </div>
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
            <InputWithActionButton
                label={t('EmailAddress-(Optional)')}
                placeholder={t('emailAddress')}
                style={watch('email') ? { direction: 'ltr' } : undefined}
                {...register('email', {
                    validate: validateInput,
                })}
                error={errors?.email?.message}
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
                onClick={handleSubmit(onSubmit)}
                type="button"
                loading={isPending}
                disabled={!isValid || isPending}
                className="float-right mt-4 h-10 w-full rounded-[0.75rem] bg-primary-600 px-3 text-base font-semibold text-[#fff] lg:h-fit lg:px-7 lg:text-lg"
            >
                {t('sign-up')}
            </Button>

            {/* <span className="my-5 flex w-full flex-row items-center justify-center text-lg text-grayscale-700">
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
            </span> */}
        </form>
    )
}
export default SignupWithEmailField
