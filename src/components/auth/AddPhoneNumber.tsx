import { cn } from '@/lib/utils'
import { CountryType } from '@/queries/addresses/addresses'
import { useSendOTP } from '@/queries/auth'
import fetchWithAuth from '@/queries/fetchWithAuth/fetchWithAuth'
import { Response } from '@/queries/types'
import { useQuery } from '@tanstack/react-query'
import { useEffect, useState, type FC } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import { PhoneNumberInput } from '../form/phoneNumberInput'
import { Button } from '../ui/button'
import { FormType } from './AuthModal'
import Description from './components/Description'
import TitlePage from './components/TitlePage'
import useParams, { ParamsEnum } from './hooks/useParams'
import { useTranslations } from 'next-intl'
import CaptchaCode from './CaptchaCode'
import useShowModal from '../ShowModalWithRedux/useShowModal'

interface AddPhoneNumberProps {
    className?: string
    onClose?: () => void
}

type IFormType = {
    phone: string
}

const AddPhoneNumber: FC<AddPhoneNumberProps> = ({ className, onClose }) => {
    const t = useTranslations()
    const { clearParams } = useParams()
    const { hideModal } = useShowModal()
    const {
        setError,
        clearErrors,
        register,
        setValue,
        getValues,
        formState: { errors },
        handleSubmit,
    } = useForm<IFormType>()

    const [phoneParts, setPhoneParts] = useState<{
        prefix?: string
        number?: string
    }>({})

    const { setParamsFn, param } = useParams()
    const needCaptcha = param(ParamsEnum.needCaptcha)
    const {
        data: sendCodeResult,
        isPending: sendingCode,
        mutate: sendCode,
    } = useSendOTP()

    const onSubmit: SubmitHandler<IFormType> = (data) => {
        sendCode({ emailOrPhoneNumber: data.phone })
    }

    useEffect(() => {
        if (!sendCodeResult?.success && sendCodeResult?.error?.code !== 9014) {
            setError('phone', {
                message: sendCodeResult?.snackbar?.message,
            })
        }
        if (!sendCodeResult?.success && sendCodeResult?.error?.code === 9014) {
            setParamsFn({
                emailOrPhoneNumber: getValues('phone'),
                needCaptcha: true,
            })
        }
        if (sendCodeResult?.success === true) {
            setParamsFn({
                emailOrPhoneNumber: getValues('phone'),
                codeTime: sendCodeResult?.result?.ts ?? '',
                ttl: sendCodeResult?.result?.ttl,
                formType: FormType.verifyMobile,
            })
        }
    }, [sendCodeResult])

    if (needCaptcha === 'true')
        return (
            <CaptchaCode
                onSuccess={() =>
                    setParamsFn({
                        formType: FormType.verifyMobile,
                    })
                }
            />
        )

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className={cn(
                'flex h-full flex-col justify-start gap-6',
                className
            )}
        >
            <div className="flex flex-col justify-start">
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
                label={t('phone-number')}
                style={{ direction: 'ltr' }}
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
                    setValue('phone', `${e.country?.phonePrefix}${e.number}`)
                }}
                onError={(err) => {
                    if (err) setError('phone', { message: err })
                    else clearErrors('phone')
                }}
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
                    onClick={() => {
                        clearParams()
                        hideModal()
                    }}
                >
                    Skip
                </span>
            </div>
        </form>
    )
}
export default AddPhoneNumber
