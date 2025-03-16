import { cn } from '@/lib/utils'
import { CountryType } from '@/queries/addresses/addresses'
import { useSendOTP } from '@/queries/auth'
import fetchWithAuth from '@/queries/fetchWithAuth/fetchWithAuth'
import { Response } from '@/queries/types'
import { useQuery } from '@tanstack/react-query'
import { useEffect, type FC } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import { PhoneNumberInput } from '../form/phoneNumberInput'
import { Button } from '../ui/button'
import { FormType } from './AuthModal'
import Description from './components/Description'
import TitlePage from './components/TitlePage'
import useParams from './hooks/useParams'
import { useTranslations } from 'next-intl'

interface AddPhoneNumberProps {
    className?: string
    onClose?: () => void
}

type IFormType = {
    phone: string
}

const AddPhoneNumber: FC<AddPhoneNumberProps> = ({ className, onClose }) => {
    const t = useTranslations()
    const {
        register,
        setValue,
        getValues,
        formState: { errors },
        handleSubmit,
    } = useForm<IFormType>()

    const { data: countries } = useQuery({
        queryKey: ['countries'],
        queryFn: async (): Promise<Response<CountryType[]>> => {
            const response = await fetchWithAuth('/locations/countries')
            return await response.json()
        },
    })

    const { setParamsFn } = useParams()
    const {
        data: sendCodeResult,
        isPending: sendingCode,
        mutate: sendCode,
    } = useSendOTP()

    const onSubmit: SubmitHandler<IFormType> = (data) => {
        sendCode({ emailOrPhoneNumber: data.phone })
    }

    useEffect(() => {
        if (sendCodeResult?.success === true) {
            setParamsFn({
                emailOrPhoneNumber: getValues('phone'),
                codeTime: sendCodeResult?.result?.ts ?? '',
                formType: FormType.verifyMobile,
            })
        }
    }, [sendCodeResult])

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className={cn(
                'flex h-full flex-col items-center justify-start gap-6',
                className
            )}
        >
            <div>
                <TitlePage
                    title="Add an Email Address"
                    className="flex w-full flex-row items-start justify-start"
                />
                <Description
                    className="w-full"
                    description="To enhance your account security, add an email address as well."
                />
            </div>
            <PhoneNumberInput
                countries={countries?.result}
                label={t('Phone-Number')}
                style={{ direction: 'ltr' }}
                {...register('phone', {
                    required: {
                        message: t('ThisFieldIsRequired'),
                        value: true,
                    },
                })}
                onChangeValue={(e) =>
                    setValue('phone', `${e.country?.phonePrefix}${e.number}`)
                }
                error={errors?.phone?.message}
            />

            <Description description="Add an email address will enhance your account security and you can also received security notification via email. You can also use your email address to sign in to your account via OTP." />
            <Button
                disabled={sendingCode}
                loading={sendingCode}
                type="submit"
                variant={'default'}
                className="w-full"
            >
                Add Email Address
            </Button>
            <div className="flex w-full flex-row items-center justify-center gap-1">
                <Description description="Don’t have an email address?" />
                <span
                    className="cursor-pointer font-semibold text-primary-600 underline"
                    onClick={onClose}
                >
                    Skip
                </span>
            </div>
        </form>
    )
}
export default AddPhoneNumber
