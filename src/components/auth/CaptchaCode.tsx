import { TypeOfAction, useSendOTP } from '@/queries/auth'
import { Edit, Refresh } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { useEffect, useState, type FC } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import { v4 as uuidv4 } from 'uuid'
import { InputWithActionButton } from '../form/inputWithActionButton'
import ShowCaptcha from '../ShowCaptcha/ShowCaptcha'
import { Button } from '../ui/button'
import { FormType } from './AuthModal'
import TitlePage from './components/TitlePage'
import useParams, { ParamsEnum } from './hooks/useParams'

interface CaptchaCodeProps {
    onSuccess?: () => void
    emailOrPhoneNumber?: string
}

interface IFormInput {
    captchaCode: string
    captchaKey: string
}
const CaptchaCode: FC<CaptchaCodeProps> = ({
    onSuccess,
    emailOrPhoneNumber: userName,
}) => {
    const t = useTranslations()
    const sendOtp = useSendOTP()
    const translateAuth = useTranslations()
    const [uid, setUid] = useState<string>()

    const { param, setParamsFn } = useParams()
    const emailOrPhoneNumber =
        userName || param(ParamsEnum.emailOrPhoneNumber) || ''
    const {
        watch,
        register,
        handleSubmit,
        setError,
        formState: { errors },
    } = useForm<IFormInput>()

    const getUid = () => {
        const newUid = uuidv4()
        setUid(newUid)
    }

    useEffect(() => {
        getUid()
    }, [])

    const onSubmit: SubmitHandler<IFormInput> = (data) => {
        sendOtp.mutate({
            ...data,
            captchaKey: uid,
            emailOrPhoneNumber,
            otpRequired: true,
        })
    }

    const code = watch('captchaCode')

    useEffect(() => {
        if (!sendOtp.data?.success)
            setError('captchaCode', {
                type: 'manual',
                message: sendOtp.data?.snackbar?.message,
            })
        if (sendOtp.data?.success == true && onSuccess) {
            onSuccess()
            setParamsFn({
                codeTime: sendOtp?.data?.result?.ts,
                ttl: sendOtp?.data?.result?.ttl ?? 120,
                emailOrPhoneNumber,
                formType:
                    param(ParamsEnum.type) === TypeOfAction.FORGOTPASSWORD
                        ? FormType.verifyUserForChangePassword
                        : FormType.getVerificationCode,
                needCaptcha: false,
                message: sendOtp?.data?.result?.message,
            })
        }
        if (sendOtp.data?.success == true && !onSuccess) {
            setParamsFn({
                codeTime: sendOtp?.data?.result?.ts,
                ttl: sendOtp?.data?.result?.ttl ?? 120,
                formType:
                    param(ParamsEnum.type) === TypeOfAction.FORGOTPASSWORD
                        ? FormType.verifyUserForChangePassword
                        : FormType.getVerificationCode,
                emailOrPhoneNumber,
                needCaptcha: false,
                message: sendOtp?.data?.result?.message,
            })
        }
    }, [sendOtp?.data])

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex h-fit flex-col items-start justify-center gap-4"
        >
            <TitlePage title={translateAuth('captcha-title')} />

            <section className="flex w-full flex-row items-center justify-center gap-5">
                <ShowCaptcha uid={uid} />
                <Button
                    variant={'outline'}
                    onClick={getUid}
                    className="h-10 w-10 p-1 text-primary-600"
                >
                    <Refresh size={20} />
                </Button>
            </section>
            <div className="flex w-full flex-col">
                <InputWithActionButton
                    className="text-2xl"
                    style={{ direction: 'ltr' }}
                    autoFocus
                    placeholder="----"
                    label={translateAuth('captcha-title')}
                    {...register('captchaCode', {
                        maxLength: 4,
                        required: {
                            message: t('ThisFieldIsRequired'),
                            value: true,
                        },
                    })}
                    // icon={captcha}
                />
                {errors.captchaCode && (
                    <span className="text-red-500">
                        {errors.captchaCode.message}
                    </span>
                )}
            </div>
            <Button
                disabled={sendOtp.isPending || code?.length !== 4}
                type="submit"
                className="float-right h-10 w-full rounded-[0.75rem] bg-primary-600 px-3 text-base font-semibold text-[#fff] lg:h-fit lg:px-7 lg:text-lg"
            >
                {t('verify')}
            </Button>

            <span
                className="mx-auto mt-14 flex cursor-pointer flex-row justify-center gap-1 text-primary-600 underline"
                onClick={() => {
                    setParamsFn({
                        formType: FormType.getUserName,
                        needCaptcha: false,
                    })
                }}
            >
                <Edit size="1.5rem" variant="Outline" />
                {t('change-email-phone')}
            </span>
        </form>
    )
}
export default CaptchaCode
