import { useTranslations } from 'next-intl'
import { useEffect, useState, type FC } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import useParams, { ParamsEnum } from './hooks/useParams'
import { cn } from '@/lib/utils'
import { InputWithActionButton } from '../form/inputWithActionButton'
import { Button } from '../ui/button'

import { DateType } from '@/_types/date'
import { CountryType, useAddresses } from '@/queries/addresses/addresses'
import { DatePickerInput } from '../form/datePicker'
import { PhoneNumberInput } from '../form/phoneNumberInput'
import { FormType } from './AuthModal'
import { useSendOTP } from '@/queries/auth/sendOTP'
import { checkUser, TypeOfAction } from '@/queries/auth'
import { useMutation, useQuery } from '@tanstack/react-query'
import { format, parse } from 'date-fns'
import fetchWithAuth from '@/queries/fetchWithAuth/fetchWithAuth'
import { Response } from '@/queries/types'

interface SignUpProps {
    className?: string
}
interface IFormInput {
    emailOrPhoneNumber: string
    firstName: string
    lastName: string
    birthDate: string
    type: TypeOfAction
}

const SignUp: FC<SignUpProps> = ({ className }) => {
    const t = useTranslations()
    const { data: countries } = useQuery({
        queryKey: ['countries'],
        queryFn: async (): Promise<Response<CountryType[]>> => {
            const response = await fetchWithAuth('/locations/countries')
            return await response.json()
        },
    })

    const {
        watch,
        setValue,
        register,
        getValues,
        setError,
        handleSubmit,
        formState: { errors },
    } = useForm<IFormInput>()

    const { setParamsFn } = useParams()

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
            if (result?.available === true) {
                setError('emailOrPhoneNumber', {
                    type: 'manual',
                    message: t('user-exist'),
                })
                return
            }

            if (result?.needCaptcha === true) {
                setParamsFn({
                    ...result,
                    lastName: getValues('lastName'),
                    firstName: getValues('firstName'),
                    birthDate: format(
                        parse(getValues('birthDate'), 'y/m/d', new Date()),
                        'yyyy-mm-dd'
                    ),
                    emailOrPhoneNumber: getValues('emailOrPhoneNumber'),
                    formType: FormType.captchaCode,
                    type:TypeOfAction.SIGNUP
                })
                return
            } else {
                sendCode({
                    emailOrPhoneNumber: getValues('emailOrPhoneNumber'),
                })
                setParamsFn({
                    ...result,
                    type:TypeOfAction.SIGNUP,
                    lastName: getValues('lastName'),
                    firstName: getValues('firstName'),
                    birthDate: format(
                        parse(getValues('birthDate'), 'y/m/d', new Date()),
                        'yyyy-mm-dd'
                    ),
                    emailOrPhoneNumber: getValues('emailOrPhoneNumber'),
                    formType: FormType.getVerificationCode,
                })
                return
            }
        },
    })

    const onSubmit: SubmitHandler<IFormInput> = async (data) => {
        mutate({ emailOrPhoneNumber: data.emailOrPhoneNumber })
    }

    return (
        <form
            className={cn(
                'flex h-full flex-col items-start justify-around gap-4',
                className
            )}
        >
            <span className="mt-4 text-3xl font-bold">
                {t('create-an-account')}
            </span>
            <span className="mt-4 text-lg font-normal text-grayscale-700">
                {t('fill-in-your-details-to-set-up-your-account')}
            </span>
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
                })}
                error={errors?.firstName?.message}
            />
            <InputWithActionButton
                defaultValue={''}
                placeholder={t('last-name')}
                label={t('last-name')}
                className="direction-alternate-reverse"
                autoFocus
                {...register('lastName', {
                    required: {
                        message: t('ThisFieldIsRequired'),
                        value: true,
                    },
                })}
                error={errors?.lastName?.message}
            />
            <PhoneNumberInput
                countries={countries?.result}
                label="Phone Number"
                style={{ direction: 'ltr' }}
                {...register('emailOrPhoneNumber', {
                    required: {
                        message: t('ThisFieldIsRequired'),
                        value: true,
                    },
                })}
                onChangeValue={(e) =>
                    setValue(
                        'emailOrPhoneNumber',
                        `${e.country?.phonePrefix}${e.number}`
                    )
                }
                error={errors?.emailOrPhoneNumber?.message}
            />

            <div className="m-auto flex w-full flex-row items-center justify-center">
                <DatePickerInput
                    onSelectDate={(date) =>
                        setValue(
                            'birthDate',
                            `${date?.year}/${date?.month}/${date?.day}`
                        )
                    }
                    calendarPopperPosition="top"
                    placeholder={t('date-of-birth')}
                    label={t('select-date-of-birth')}
                    calendarTodayClassName="calendarToday"
                    calendarSelectedDayClassName="calendarSelectedDay"
                    inputClassName="w-full "
                    maximumDate={{
                        year: new Date().getFullYear(),
                        month: new Date().getMonth() + 1,
                        day: new Date().getDate(),
                    }}
                    {...register('birthDate', {
                        required: {
                            message: t('ThisFieldIsRequired'),
                            value: true,
                        },
                    })}
                    error={errors?.birthDate?.message}
                />
            </div>

            <Button
                onClick={handleSubmit(onSubmit)}
                type="button"
                className="float-right mt-8 h-12 w-full rounded-[0.75rem] bg-primary-600 px-3 py-5 text-base font-semibold text-[#fff] lg:h-fit lg:px-7 lg:py-4 lg:text-lg"
            >
                {t('sign-up')}
            </Button>

            <span className="my-5 flex w-full flex-row items-center justify-center text-lg text-grayscale-700">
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
