'use client'
import { InitUserDataType } from '@/_types/user'
import OTPCode from '@/components/dashboard/CustomerProfile/component/deleteAccount/OTPCode'
import { CalendarLocale } from '@/components/form/datePicker/CalendarLocale'
import FaEnDatePicker from '@/components/form/datePicker/DariDatePicker'
import Modal2 from '@/components/modals/modal2'
import { Button } from '@/components/ui/button'
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form'
import useQueryParamsNoReload from '@/hooks/useQueryParams'
import { useRouter } from '@/navigation'
import { ResultSendOTP, useSendOTP } from '@/queries/auth'
import useUserData from '@/queries/user/useUserData'
import { format } from 'date-fns'
import { Calendar, Call, Message, User } from 'iconsax-react'
import { useLocale, useTranslations } from 'next-intl'
import { FC, useCallback, useEffect, useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import { IUserInfo } from '../../_types'
import { InputField } from './InputField'

const BadgeRequire = () => (
    <span className="absolute top-0 text-destructive">*</span>
)
interface IUserEdit {
    className?: string
    userData?: InitUserDataType['user']
}

export const UserEdit: FC<IUserEdit> = ({ className, userData }) => {
    const { clear, setParam } = useQueryParamsNoReload()
    const t = useTranslations()
    const locale = useLocale()
    const router = useRouter()

    const today = new Date()
    const minAge = today.getFullYear() - 100
    const maxAge = today.getFullYear() - 13

    const refPhoneEdit = useRef<HTMLButtonElement>(null)
    const [responseOTP, setResponseOTP] = useState<ResultSendOTP>()
    const [isOTP, setIsOTP] = useState<boolean>(false)

    const { updateUserData, updateUserPending } = useUserData()
    const requestCode = useSendOTP()

    const form = useForm<IUserInfo>({
        mode: 'onChange',
        defaultValues: {
            birthday: undefined,
            firstName: '',
            lastName: '',
            email: '',
            phone: '',
        },
    })

    const isDisable = !form.formState.isValid

    const updateFormData = useCallback(() => {
        if (userData) {
            form.setValue('firstName', userData.firstName)
            form.setValue('lastName', userData.lastName)
            form.setValue('email', userData.email)
            form.setValue('phone', userData.phone)
        }
        if (userData?.birthDate) {
            form.setValue('birthday', format(userData?.birthDate, 'yyyy-MM-dd'))
        }
    }, [userData, form])

    useEffect(() => {
        updateFormData()
    }, [updateFormData])

    const updateUser = () => {
        const { birthday, firstName, lastName, email } = form.getValues()

        updateUserData(
            {
                birthDate: birthday,
                firstName,
                lastName,
                email,
            },
            {
                onSuccess: ({ success }) => {
                    if (success) clear('status')
                },
            }
        )
    }

    const onSubmit = useCallback(
        (data: IUserInfo) => {
            if (!data.phone) return
            setParam([{ name: 'emailOrPhoneNumber', value: data.phone },{name:"isOtp",value:"true"}])

            // requestCode.mutateAsync(
            //     {
            //         emailOrPhoneNumber: data.phone,
            //     },
            //     {
            //         onSuccess: ({ success, result }) => {
            //             if (success && result) {
            //                 setResponseOTP(result)
            //                 setIsOTP(true)
            //             }
            //         },
            //     }
            // )
        },
        [setParam]
    )

    const onCloseModal = () => {
        router.push(
            {
                pathname: '/dashboard/profile',
                query: { status: 'edit' },
            },
            { scroll: false }
        )
    }

    return (
        <>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)}>
                    <div className="max-w-xs space-y-4">
                        <FormField
                            name="firstName"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>
                                        {t('first-name')} <BadgeRequire />
                                    </FormLabel>
                                    <FormControl>
                                        <InputField
                                            Icon={<User size={18} />}
                                            {...field}
                                            placeholder={t(
                                                'placeholder-first-name'
                                            )}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                            rules={{
                                required: true,
                            }}
                        />
                        <FormField
                            name="lastName"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>
                                        {t('last-name')} <BadgeRequire />
                                    </FormLabel>
                                    <FormControl>
                                        <InputField
                                            Icon={<User size={18} />}
                                            {...field}
                                            placeholder={t(
                                                'placeholder-last-name'
                                            )}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                            rules={{
                                required: true,
                            }}
                        />

                        <FormField
                            name="email"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>{t('email')} </FormLabel>
                                    <FormControl>
                                        <InputField
                                            Icon={<Message size={18} />}
                                            {...field}
                                            placeholder={t('placeholder-email')}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            name="phone"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>
                                        {t('phone-number')} <BadgeRequire />
                                    </FormLabel>
                                    <FormControl>
                                        <InputField
                                            Icon={<Call size={18} />}
                                            className="rtl:[&_input]:text-right"
                                            {...field}
                                            placeholder={t(
                                                'placeholder-phone-number'
                                            )}
                                            dir="ltr"
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                            rules={{
                                required: true,
                            }}
                        />
                        <FormField
                            name="birthday"
                            render={({ field, fieldState }) => (
                                <FormItem>
                                    <FormLabel>{t('birthday')}</FormLabel>
                                    <FormControl>
                                        <div className="flex items-center rounded-lg border border-input">
                                            <Calendar
                                                variant="Linear"
                                                size={22}
                                                className="ms-2 text-grayscale-700"
                                            />
                                            <FaEnDatePicker
                                                lang={
                                                    (locale as keyof CalendarLocale) ??
                                                    'fa-AF'
                                                }
                                                onChange={(e) =>
                                                    field.onChange(e)
                                                }
                                                value={field.value}
                                                maxDate={`${maxAge}-12-31`}
                                                minDate={`${minAge}-01-01`}
                                                error={
                                                    fieldState?.error?.message
                                                }
                                                className="border-none"
                                            />
                                        </div>
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>
                    <div className="flex justify-end gap-3">
                        <Button
                            type="button"
                            size={'sm'}
                            variant={'secondary'}
                            onClick={() => clear('status')}
                        >
                            {t('cancel')}
                        </Button>
                        <Button
                            type="submit"
                            size={'sm'}
                            variant={'secondary'}
                            disabled={isDisable}
                            loading={updateUserPending}
                        >
                            {t('save-changes')}
                        </Button>
                    </div>
                </form>
            </Form>
            <Modal2
                open={isOTP}
                onClose={onCloseModal}
                className="z-[999] h-auto w-full max-lg:items-center lg:max-w-md"
                component={
                    <OTPCode
                        responseOTP={responseOTP}
                        onSuccessVerify={updateUser}
                        onClose={() => setIsOTP(false)}
                        isNotification={false}
                    />
                }
                trigger=""
            />
        </>
    )
}
