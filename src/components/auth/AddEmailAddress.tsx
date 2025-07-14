import { cn } from '@/lib/utils'
import { useSendOTP } from '@/queries/auth'
import { useTranslations } from 'next-intl'
import { useEffect, type FC } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import { InputWithActionButton } from '../form/inputWithActionButton'
import { Button } from '../ui/button'
import Description from './components/Description'
import TitlePage from './components/TitlePage'
import useParams, { ParamsEnum } from './hooks/useParams'
import useShowModal from '../ShowModalWithRedux/useShowModal'
import { FormType } from './AuthModal'
import CaptchaCode from './CaptchaCode'

interface AddEmailAddressProps {
    className?: string
    onClose?: () => void
}

type IFormType = {
    email: string
}

const AddEmailAddress: FC<AddEmailAddressProps> = ({ className, onClose }) => {
    const t = useTranslations()
    const { setParamsFn, clearParams, param } = useParams()
    const needCaptcha = param(ParamsEnum.needCaptcha)
    const { hideModal } = useShowModal()
    const {
        setError,
        register,
        getValues,
        formState: { errors },
        handleSubmit,
    } = useForm<IFormType>()

    const {
        data: sendCodeResult,
        isPending: sendingCode,
        mutate: sendCode,
    } = useSendOTP()

    const onSubmit: SubmitHandler<IFormType> = async (data) => {
        sendCode({ emailOrPhoneNumber: data.email })
    }
    useEffect(() => {
        if (!sendCodeResult?.success && sendCodeResult?.error?.code !== 9014) {
            setError('email', {
                message: sendCodeResult?.snackbar?.message,
            })
        }
        if (!sendCodeResult?.success && sendCodeResult?.error?.code === 9014) {
            setParamsFn({
                emailOrPhoneNumber: getValues('email'),
                needCaptcha: true,
            })
        }
        if (sendCodeResult?.success === true) {
            setParamsFn({
                emailOrPhoneNumber: getValues('email'),
                codeTime: sendCodeResult?.result?.ts ?? '',
                ttl: sendCodeResult?.result?.ttl,
                formType: FormType.verifyEmail,
            })
        }
    }, [sendCodeResult])

    if (needCaptcha === 'true')
        return (
            <CaptchaCode
                onSuccess={() =>
                    setParamsFn({
                        formType: FormType.verifyEmail,
                    })
                }
            />
        )

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className={cn(
                'flex h-full flex-col items-center justify-start gap-6',
                className
            )}
        >
            <div className="flex flex-col justify-start">
                <TitlePage
                    title={t('Add-an-Email-Address')}
                    className="flex w-full flex-row items-start justify-start"
                />
                <Description
                    className="w-full"
                    description={t(
                        'To-enhance-your-account-security-add-an-email-address-as-well'
                    )}
                />
            </div>
            <InputWithActionButton
                {...register('email', {
                    required: {
                        value: true,
                        message: t('ThisFieldIsRequired'),
                    },
                })}
                label={t('email')}
                placeholder="test@mail.com"
                error={errors?.email?.message}
            />

            <Description
                description={t(
                    'Add-an-email-address-will-enhance-your-security-and-you-can-also-received-security-notification-via-email-You-can-also-use-your-email-address-to-sign-in-to-your-account-via-OTP'
                )}
            />
            <Button
                disabled={sendingCode}
                loading={sendingCode}
                type="submit"
                variant={'default'}
                className="w-full"
            >
                {t('add-email-address')}
            </Button>
            <div className="flex w-full flex-row items-center justify-center gap-1">
                <Description description={t('Do-not-have-email-address')} />
                <span
                    onClick={() => {
                        clearParams()
                        hideModal()
                    }}
                    className="cursor-pointer font-semibold text-primary-600 underline"
                >
                    {t('skip')}
                </span>
            </div>
        </form>
    )
}
export default AddEmailAddress
