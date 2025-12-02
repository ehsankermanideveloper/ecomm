import { cn } from '@/lib/utils'
import moment from 'moment-jalaali'
import { useTranslations } from 'next-intl'
import { useRef, useState, type FC } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import { InputWithActionButton } from '../form/inputWithActionButton'
import { Button } from '../ui/button'
import useParams, { ParamsEnum } from './hooks/useParams'

import { emailRegex } from '@/lib/regex'
import { TypeOfAction } from '@/queries/auth'
import { signupAPI } from '@/queries/auth/SignUp'
import { Response } from '@/queries/types'
import { login } from '@/redux/auth/authSlice'
import { useAppDispatch } from '@/redux/store'
import { useMutation } from '@tanstack/react-query'
import { useParams as useParamsNext } from 'next/navigation'
import { toast } from 'react-toastify'
import { DatePickerInput } from '../form/datePicker'
import useShowModal from '../ShowModalWithRedux/useShowModal'
import { FormType } from './AuthModal'
import Description from './components/Description'
import TitlePage from './components/TitlePage'
import { useTokenRedirect } from './components/useTokenredirect'
import { InputType } from './VerifyEmailOrMobile'
import { useOnClickOutside } from 'usehooks-ts'
import { SelectedValue } from 'react-day-picker'
import CustomCalendar from '../customCalendar'
import { Calendar } from 'iconsax-react'
import ShowDateAndTime from '../ShowDateAndTime'

interface SignupWithEmailFieldProps {
    className?: string
}
interface IFormInput {
    email?: string
    firstName: string
    lastName: string
    birthDate: string
    type: TypeOfAction
}

const SignupWithEmailField: FC<SignupWithEmailFieldProps> = ({ className }) => {
    const t = useTranslations()
    const { setModal } = useShowModal()
    const dispatch = useAppDispatch()
    const { param, setParamsFn, clearParams } = useParams()
    const token = param(ParamsEnum.token)

    const [isDatePickerOpen, setIsDatePickerOpen] = useState<boolean>(false)
    const datePickerRef = useRef<HTMLDivElement | null>(null)
    useOnClickOutside(datePickerRef, () => setIsDatePickerOpen(false))
    const today = new Date()
    const minAge = today.getFullYear() - 100
    const maxAge = today.getFullYear() - 13
    const [date, setDate] = useState<SelectedValue<{ mode: 'single' }>>()

    const {
        watch,
        setValue,
        register,
        getValues,
        unregister,
        setError,
        handleSubmit,
        formState: { errors },
    } = useForm<IFormInput>()

    useTokenRedirect(token)

    const { data, mutate, isPending } = useMutation({
        mutationFn: signupAPI,
        onError: (err: Response<null>) => {
            console.log({ err })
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
    }) => {
        if (token && (!email || email?.length === 0))
            mutate({ birthDate, firstName, lastName, token })
        else if (token && email)
            mutate({ birthDate, firstName, lastName, email, token })
    }

    const validateInput = (value?: string) => {
        if (value?.length === 0) return true
        if (value && emailRegex.test(value)) return true
        return t('message-email-valid')
    }

    return (
        <form
            className={cn(
                'flex h-full flex-col items-start justify-start gap-2',
                className
            )}
        >
            <div className="flex flex-col justify-start gap-1">
                <TitlePage title={t('create-an-account')} />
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
                })}
                error={errors?.lastName?.message}
            />
            <InputWithActionButton
                label={t('EmailAddress-(Optional)')}
                placeholder={t('EmailAddress-(Optional)')}
                style={{ direction: 'ltr' }}
                {...register('email', {
                    validate: validateInput,
                })}
                error={errors?.email?.message}
            />

            {/* <div className="mx-auto flex w-full flex-row items-center justify-center">
                <DatePickerInput
                    onSelectDate={(date) => {
                        setError('birthDate', { message: '' })
                        setValue(
                            'birthDate',
                            moment(
                                `${date?.year}-${date?.month}-${date?.day}`,
                                'jYYYY-jMM-jDD'
                            ).format('YYYY-MM-DD')
                        )
                    }}
                    value={
                        watch('birthDate')
                            ? locale == 'en'
                                ? {
                                      year: moment(
                                          watch('birthDate'),
                                          'YYYY-MM-DD'
                                      ).year(),
                                      day: moment(
                                          watch('birthDate'),
                                          'YYYY-MM-DD'
                                      ).date(),
                                      month:
                                          moment(
                                              watch('birthDate'),
                                              'YYYY-MM-DD'
                                          ).month() + 1,
                                  }
                                : {
                                      year: moment(
                                          watch('birthDate'),
                                          'YYYY-MM-DD'
                                      ).jYear(),
                                      day: moment(
                                          watch('birthDate'),
                                          'YYYY-MM-DD'
                                      ).jDate(),
                                      month:
                                          moment(
                                              watch('birthDate'),
                                              'YYYY-MM-DD'
                                          ).jMonth() + 1,
                                  }
                            : undefined
                    }
                    calendarPopperPosition="top"
                    placeholder={t('date-of-birth')}
                    label={t('select-date-of-birth')}
                    calendarTodayClassName="calendarToday"
                    calendarSelectedDayClassName="calendarSelectedDay"
                    inputClassName="w-full "
                    defaultDate={
                        locale === 'en'
                            ? {
                                  year: new Date().getFullYear() - 20,
                                  month: new Date().getMonth() + 1,
                                  day: new Date().getDate(),
                              }
                            : {
                                  year: Number(moment().format('jYYYY')) - 20,
                                  month: Number(moment().format('jMM')),
                                  day: Number(moment().format('jDD')),
                              }
                    }
                    maximumDate={
                        locale === 'en'
                            ? {
                                  year: new Date().getFullYear() - 13,
                                  month: new Date().getMonth() + 1,
                                  day: new Date().getDate(),
                              }
                            : {
                                  year: Number(moment().format('jYYYY')) - 13,
                                  month: Number(moment().format('jMM')),
                                  day: Number(moment().format('jDD')),
                              }
                    }
                    {...register('birthDate', {
                        required: {
                            message: t('ThisFieldIsRequired'),
                            value: true,
                        },
                    })}
                    error={errors?.birthDate?.message}
                />
            </div> */}
            <div
                className="relative flex w-full flex-col gap-1"
                ref={datePickerRef}
            >
                <label className={cn('text-sm font-medium text-[#3E5D66]')}>
                    {t('select-date-of-birth')}{' '}
                </label>
                <Button
                    type="button"
                    variant="outline"
                    id="date"
                    className="w-full justify-between border-border-primary bg-white font-normal text-grayscale-950"
                    onClick={() => setIsDatePickerOpen(!isDatePickerOpen)}
                >
                    {date ? (
                        <ShowDateAndTime date={date} showDate />
                    ) : (
                        t('select-date-of-birth')
                    )}
                    <Calendar size={20} />
                </Button>
                {isDatePickerOpen && (
                    <div className="absolute bottom-full left-1/2 z-[9999] mb-1 w-full -translate-x-1/2">
                        <CustomCalendar
                            mode="single"
                            selected={date}
                            onSelect={(d) => {
                                setIsDatePickerOpen(false)
                                setDate(d)
                            }}
                            minAge={minAge}
                            maxAge={maxAge}
                        />
                    </div>
                )}
            </div>

            <Button
                onClick={handleSubmit(onSubmit)}
                type="button"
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
