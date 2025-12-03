import { useSendOTP } from '@/queries/auth'
import { Edit } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { ReactNode, useEffect, useState, type FC } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import { v4 as uuidv4 } from 'uuid'
import Captcha from '../captcha'
import { InputWithActionButton } from '../form/inputWithActionButton'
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
    const [captcha, setCaptcha] = useState<ReactNode>()
    const { param, setParamsFn } = useParams()
    const emailOrPhoneNumber =
        userName || param(ParamsEnum.emailOrPhoneNumber) || ''
    const {
        register,
        handleSubmit,
        setError,
        formState: { errors },
    } = useForm<IFormInput>()

    useEffect(() => {
        const captcha = async () => {
            const newUid = await uuidv4()
            setCaptcha(<Captcha uid={newUid} />)
            setUid(newUid)
        }
        captcha()
    }, [])

    const onSubmit: SubmitHandler<IFormInput> = (data) => {
        sendOtp.mutate({
            ...data,
            captchaKey: uid,
            emailOrPhoneNumber,
            otpRequired: true,
        })
    }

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
                needCaptcha: false,
                message: sendOtp?.data?.result?.message,
            })
        }
        if (sendOtp.data?.success == true && !onSuccess) {
            setParamsFn({
                codeTime: sendOtp?.data?.result?.ts,
                ttl: sendOtp?.data?.result?.ttl ?? 120,
                formType: FormType.getVerificationCode,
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

            <div className="m-auto flex h-20 w-full flex-row justify-center text-center">
                {captcha}
            </div>
            <div className="flex w-full flex-col">
                <InputWithActionButton
                    className="text-2xl"
                    style={{ direction: 'ltr' }}
                    autoFocus
                    placeholder="----"
                    label={translateAuth('captcha-title')}
                    {...register('captchaCode')}
                    // icon={captcha}
                />
                {errors.captchaCode && (
                    <span className="text-red-500">
                        {errors.captchaCode.message}
                    </span>
                )}
            </div>
            <Button
                disabled={sendOtp.isPending}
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
