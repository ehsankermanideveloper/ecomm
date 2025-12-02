import { cn } from '@/lib/utils'
import { useTranslations } from 'next-intl'
import { useEffect, useRef, useState, type FC } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import { InputWithActionButton } from '../form/inputWithActionButton'
import { Button } from '../ui/button'
import useParams from './hooks/useParams'
import moment from 'moment-jalaali'
import { checkUser, TypeOfAction } from '@/queries/auth'
import { useSendOTP } from '@/queries/auth/sendOTP'
import { useMutation } from '@tanstack/react-query'
import { format, parse } from 'date-fns'
import { ChevronDownIcon } from 'lucide-react'
import { useParams as useParamsNext } from 'next/navigation'
import CustomCalendar from '../customCalendar'
import { PhoneNumberInput } from '../form/phoneNumberInput'
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover'
import { FormType } from './AuthModal'
import Description from './components/Description'
import TitlePage from './components/TitlePage'
import { useOnClickOutside } from 'usehooks-ts'
import ShowDateAndTime from '../ShowDateAndTime'
import formatDate from '@/lib/formatDate'
import { Calendar } from 'iconsax-react'
import { DatePickerInput } from '../form/datePicker'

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
    const { locale } = useParamsNext()
    const [isDatePickerOpen, setIsDatePickerOpen] = useState<boolean>(false)
    const datePickerRef = useRef<HTMLDivElement | null>(null)
    useOnClickOutside(datePickerRef, () => setIsDatePickerOpen(false))
    const today = new Date()
    const minAge = today.getFullYear() - 100
    const maxAge = today.getFullYear() - 13
    const [date, setDate] = useState<string | undefined>(String(maxAge))

    const {
        watch,
        setValue,
        register,
        getValues,
        setError,
        handleSubmit,
        formState: { errors },
    } = useForm<IFormInput>()

    useEffect(() => {
        if (date) {
            setValue('birthDate', date)
        }
    }, [date, setValue])

    const { setParamsFn } = useParams()

    const {
        data: sendCodeResult,
        isPending: sendingCode,
        mutate: sendCode,
    } = useSendOTP()

    const { isPending, mutate } = useMutation({
        mutationFn: checkUser,
        onSuccess: async ({ result, success, snackbar }) => {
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
                    lastName: getValues('lastName'),
                    firstName: getValues('firstName'),
                    birthDate: format(
                        parse(getValues('birthDate'), 'yyyy-mm-dd', new Date()),
                        'yyyy-mm-dd'
                    ),
                    emailOrPhoneNumber: getValues('emailOrPhoneNumber'),
                    formType: FormType.captchaCode,
                    type: TypeOfAction.SIGNUP,
                })
            } else {
                sendCode({
                    emailOrPhoneNumber: getValues('emailOrPhoneNumber'),
                })
            }
        },
    })

    useEffect(() => {
        if (sendCodeResult?.success === true) {
            setParamsFn({
                type: TypeOfAction.SIGNUP,
                lastName: getValues('lastName'),
                firstName: getValues('firstName'),
                birthDate: format(
                    parse(getValues('birthDate'), 'yyyy-mm-dd', new Date()),
                    'yyyy-mm-dd'
                ),
                emailOrPhoneNumber: getValues('emailOrPhoneNumber'),
                formType: FormType.getVerificationCode,
                codeTime: sendCodeResult?.result?.ts,
                ttl: sendCodeResult?.result?.ttl,
                message: sendCodeResult?.result?.message,
            })
        }
    }, [sendCodeResult, getValues, setParamsFn])

    const onSubmit: SubmitHandler<IFormInput> = async (data) => {
        mutate({ emailOrPhoneNumber: data.emailOrPhoneNumber })
    }

    return (
        <form
            className={cn(
                'relative flex h-full flex-col items-start justify-start gap-2',
                className
            )}
        >
            <TitlePage title={t('create-an-account')} />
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
            <PhoneNumberInput
                label={t('phone-number')}
                style={{ direction: 'ltr' }}
                {...register('emailOrPhoneNumber', {
                    required: {
                        message: t('ThisFieldIsRequired'),
                        value: true,
                    },
                })}
                onChangeValue={(e) => {
                    setError('emailOrPhoneNumber', { message: '' })
                    setValue(
                        'emailOrPhoneNumber',
                        `${e.country?.phonePrefix}${e.number}`
                    )
                }}
                error={errors?.emailOrPhoneNumber?.message}
            />

            <div className="mx-auto flex w-full flex-row items-center justify-center">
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
            </div>
            <Button
                loading={isPending || sendingCode}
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
