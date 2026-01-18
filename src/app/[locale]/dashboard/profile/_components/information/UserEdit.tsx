import { InitUserDataType } from '@/_types/user'
import GetVerificationCodeForm from '@/components/auth/GetOTPCodeForm'
import { DatePickerInput } from '@/components/form/datePicker'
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
import useUserData from '@/queries/user/useUserData'
import { Call, Edit, Message, User } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { FC, useCallback, useEffect, useRef } from 'react'
import { useForm } from 'react-hook-form'
import { IUserInfo } from '../../_types'
import { InputField } from './InputField'
import { usePathname, useRouter } from '@/navigation'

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
    const pathname = usePathname()
    const router = useRouter()

    const today = new Date()
    const minAge = today.getFullYear() - 100
    const maxAge = today.getFullYear() - 13
    const maxMonth = 12
    const maxDay = 29

    const refPhoneEdit = useRef<HTMLButtonElement>(null)

    const { updateUserData, updateUserPending, refetch } = useUserData()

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
            const birthday = new Date(userData?.birthDate)
            form.setValue('birthday', {
                year: birthday.getFullYear(),
                month: birthday.getMonth() + 1,
                day: birthday.getDate(),
            })
        }
    }, [userData, form])

    useEffect(() => {
        updateFormData()
    }, [updateFormData])

    const updateUser = () => {
        const { birthday, firstName, lastName, email } = form.getValues()

        updateUserData({
            birthDate: birthday
                ? `${birthday?.year}-${birthday?.month}-${birthday?.day}`
                : undefined,
            firstName,
            lastName,
            email,
        })
    }

    const verifyPhone = (phone: string) => {
        const { birthday, firstName, lastName, email } = form.getValues()

        if (phone)
            setParam([
                {
                    name: 'emailOrPhoneNumber',
                    value: phone,
                },
                {
                    name: 'birthDate',
                    value: birthday
                        ? `${birthday?.year}-${birthday?.month}-${birthday?.day}`
                        : '',
                },
                {
                    name: 'firstName',
                    value: firstName,
                },
                {
                    name: 'lastName',
                    value: lastName,
                },
                {
                    name: 'email',
                    value: email ?? '',
                },
            ])

        if (refPhoneEdit.current) refPhoneEdit.current.click()
    }

    const onSubmit = (data: IUserInfo) => {
        const { phone } = data

        if (phone !== userData?.phone) {
            verifyPhone(phone)
            return
        }

        updateUser()
    }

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
                                            {...field}
                                            placeholder={t(
                                                'placeholder-phone-number'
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
                            name="birthday"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>{t('birthday')}</FormLabel>
                                    <FormControl>
                                        <DatePickerInput
                                            onSelectDate={field.onChange}
                                            value={field.value}
                                            className="text-grayscale-70 [&_.DatePicker+svg]:ms-2.5 [&_.DatePicker+svg]:!h-6 [&_.DatePicker+svg]:!w-6 [&_.DatePicker+svg]:!text-grayscale-700 [&_.DatePicker]:order-1 [&_.DatePicker__input]:z-0 [&_.DatePicker__input]:!px-0 [&_.DatePicker__input]:!text-sm [&_.DatePicker__input]:!text-grayscale-950 [&_>div]:!rounded-lg [&_>div]:!border-input"
                                            placeholder={t(
                                                'select-date-of-birth'
                                            )}
                                            maximumDate={{
                                                year: maxAge,
                                                month: maxMonth,
                                                day: maxDay,
                                            }}
                                        />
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
                onClose={onCloseModal}
                className="z-[999] h-auto w-full max-lg:items-center lg:max-w-md"
                modalName={
                    <div className="flex aspect-square w-11 items-center justify-center rounded-full bg-warning-100">
                        <Edit size={20} className="text-warning-600" />
                    </div>
                }
                component={<GetVerificationCodeForm />}
                trigger={<button ref={refPhoneEdit}></button>}
            />
        </>
    )
}
