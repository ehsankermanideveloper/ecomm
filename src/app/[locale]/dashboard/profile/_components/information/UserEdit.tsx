import { DatePickerInput } from '@/components/form/datePicker'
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
import { Call, Message, User } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { FC, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { IUserInfo } from '../../_types'
import { InputField } from './InputField'
import { InitUserDataType } from '@/_types/user'

interface IUserEdit {
    className?: string
        userData?: InitUserDataType['user']
}

export const UserEdit: FC<IUserEdit> = ({ className,userData }) => {
    const { clear } = useQueryParamsNoReload()
    const t = useTranslations()

       const today = new Date()
    const minAge = today.getFullYear() - 100
    const maxAge = today.getFullYear() - 13
    
    const { updateUserData } = useUserData()

    const form = useForm<IUserInfo>(
        {
            mode:"onChange",
            defaultValues:{
                birthday:undefined,
                firstName:"",
                lastName:"",
                email:"",
                phone:""
            }
        }
    )

    const isDisable = !form.formState.isValid

    useEffect(()=>{
        if(userData){
            form.setValue('firstName',userData.firstName)
            form.setValue('lastName',userData.lastName)
            form.setValue('email',userData.email)
            form.setValue('phone',userData.phone)
        }
    },[userData,form])

    const handleEdit = () => {
        clear('status')
    }

    const onSubmit = (data:IUserInfo) => {
        const {birthday,firstName,lastName,phone,email} = data
        console.log({data})
        updateUserData({
            birthDate: `${birthday?.year}-${birthday?.month}-${birthday?.day}`,
            firstName,
            lastName,
            email
        })
    }

    const BadgeRequire = () => (
        <span className="absolute top-0 text-destructive">*</span>
    )
    return (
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
                                        placeholder={t('placeholder-first-name')}
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                        rules={{
                            required:true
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
                                        placeholder={t('placeholder-last-name')}
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                        rules={{
                             required: true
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
                                        placeholder={t("placeholder-phone-number")}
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
                                <FormLabel>{t('birthday')} </FormLabel>
                                <FormControl>
                                    <DatePickerInput
                                        onSelectDate={field.onChange}
                                        value={field.value}
                                        className="text-grayscale-700 [&_.DatePicker+svg]:ms-2.5 [&_.DatePicker+svg]:!h-6 [&_.DatePicker+svg]:!w-6 [&_.DatePicker]:order-1 [&_.DatePicker__input]:!px-0"
                                        placeholder={t("select-date-of-birth")}
                                        maximumDate={{
                                            year:maxAge,
                                            month:12,
                                            day:31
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
                        onClick={handleEdit}
                    >
                        {t('cancel')}
                    </Button>
                    <Button type="submit" size={'sm'} variant={'secondary'} disabled={isDisable}>
                        {t('save-changes')}
                    </Button>
                </div>
            </form>
        </Form>
    )
}
