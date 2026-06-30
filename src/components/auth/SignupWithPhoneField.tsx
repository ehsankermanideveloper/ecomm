import { cn } from '@/lib/utils'
import { useTranslations } from 'next-intl'
import { useState, type FC } from 'react'
import { Controller, SubmitHandler, useForm } from 'react-hook-form'
import { InputWithActionButton } from '../form/inputWithActionButton'
import { Button } from '../ui/button'
import useParams, { ParamsEnum } from './hooks/useParams'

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
import { PhoneNumberInput } from '../form/phoneNumberInput'
import useShowModal from '../ShowModalWithRedux/useShowModal'
import { FormType } from './AuthModal'
import Description from './components/Description'
import PasswordFields, {
    passwordValidationRules,
} from './components/PasswordFields'
import TitlePage from './components/TitlePage'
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

interface SignupWithPhoneFieldProps {
    className?: string
}
interface IFormInput {
    phone: string
    firstName: string
    lastName: string
    birthDate?: string
    newPassword: string
    confirmPassword: string
    type: TypeOfAction
    ageRange?: string
}

const SignupWithPhoneField: FC<SignupWithPhoneFieldProps> = ({ className }) => {
    const t = useTranslations()
    const personNameMessages = usePersonNameValidationMessages()
    const { setModal } = useShowModal()
    const dispatch = useAppDispatch()
    const { locale } = useParamsNext()
    const dir = useDir()
    const { param } = useParams()
    const token = param(ParamsEnum.token)
    const today = new Date()
    const minAge = today.getFullYear() - 100
    const maxAge = today.getFullYear() - 13

    const {
        control,
        setValue,
        register,
        getValues,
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

    const { data, mutate, isPending } = useMutation({
        mutationFn: signupAPI,
        onError: (err: Response<null>) => {
            let errorMessage = 'An unexpected error occurred'
            toast.error(errorMessage)
        },
        onSuccess: async (data) => {
            setTimeout(() => {
                if (!data.success) toast.error(data?.snackbar?.message)
                if (data.result?.accessToken && data.result?.refreshToken) {
                    dispatch(login(data?.result))
                    setParamsFn({
                        emailOrPhoneNumber: getValues('phone'),
                        formType: FormType.verifyMobile,
                        ttl: data?.result?.ttl ?? 120,
                        typeOfUserName: InputType.VerifyPhone,
                    })
                    setModal('auth')
                }
            }, 200)
        },
    })

    const onSubmit: SubmitHandler<IFormInput> = async ({
        phone,
        firstName,
        lastName,
        birthDate,
        ageRange,
        newPassword,
    }) => {
        if (token)
            mutate({
                phone,
                birthDate,
                ageRange,
                firstName: firstName.trim(),
                lastName: lastName.trim(),
                password: newPassword,
                token,
            })
    }

    const newPassword = watch('newPassword') ?? ''

    return (
        <form
            className={cn(
                'flex h-full flex-col items-start justify-start gap-3',
                className
            )}
        >
            <div className="flex flex-col justify-start">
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
            <PhoneNumberInput
                label={t('phone-number')}
                selectIconClassName="text-black opacity-100"
                value={phoneParts.number ?? ''}
                defaultPhonePrefix={phoneParts.prefix}
                {...register('phone', {
                    required: {
                        message: t('ThisFieldIsRequired'),
                        value: true,
                    },
                })}
                onChangeValue={(e) => {
                    setPhoneParts({
                        prefix: e.country?.phonePrefix,
                        number: e.number,
                    })
                    setValue('phone', `${e.country?.phonePrefix}${e.number}`, {
                        shouldValidate: true,
                    })
                }}
                onError={(err) => {
                    if (err) setError('phone', { message: err })
                    else clearErrors('phone')
                }}
                error={errors?.phone?.message}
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
export default SignupWithPhoneField
