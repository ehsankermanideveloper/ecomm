import { Edit } from 'iconsax-react'
import { ReactNode, useCallback, useEffect, useState, type FC } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import OtpInput from 'react-otp-input'
import { FormType } from '.'
import { Button } from '../ui/button'
import { v4 as uuidv4 } from 'uuid'
import Captcha from '../captcha'
import { InputWithActionButton } from '../form/inputWithActionButton'
import useQueryParams from '@/hooks/useQueryParams'
import { useMutation } from '@tanstack/react-query'
import { sendOTP } from '@/queries/auth'
import { useTranslations } from 'next-intl'

interface CaptchaCodeProps {}

interface IFormInput {
    emailOrPhoneNumber: string
    captchaCode: string
    captchaKey: string
}
const CaptchaCode: FC<CaptchaCodeProps> = () => {
    const t = useTranslations()
    const translateAuth = useTranslations('auth')
    const [otp, setOtp] = useState<string | null>()
    const [uid, setUid] = useState<string>()
    const [captcha, setCaptcha] = useState<ReactNode>()
    const { param, setParam, clear } = useQueryParams()

    const {
        register,
        handleSubmit,
        setError,
        formState: { errors },
    } = useForm<IFormInput>()

    const sendOTPCode = useMutation({
        mutationFn: (data: IFormInput) =>
            sendOTP(data)
                .then((data) => {
                    setParam([
                        { name: 'form', value: FormType.getVerificationCode },
                        {
                            name: 'emailOrPhoneNumber',
                            value: param('emailOrPhoneNumber') || '',
                        },
                    ])
                })
                .catch((err) => {
                    setError('captchaCode', {
                        type: 'manual',
                        message: err.message,
                    })
                }),
    })

    useEffect(() => {
        const captcha = async () => {
            const newUid = await uuidv4()
            setCaptcha(<Captcha uid={newUid} />)
            setUid(newUid)
        }
        captcha()
    }, [])

    const onSubmit: SubmitHandler<IFormInput> = (data) => {
        sendOTPCode.mutate({
            captchaCode: data.captchaCode,
            captchaKey: uid || '',
            emailOrPhoneNumber: param('emailOrPhoneNumber') || '',
        })
    }

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col items-start justify-center gap-4"
        >
            <span className="text-3xl font-bold">
                {translateAuth('captcha-title')}
            </span>

            {captcha}
            <div className="flex w-full flex-col">
                <InputWithActionButton
                    autoFocus
                    placeholder="----"
                    label={translateAuth('captcha-title')}
                    {...register('captchaCode')}
                />
                {errors.captchaCode && (
                    <span className="text-red-500">
                        {errors.captchaCode.message}
                    </span>
                )}
            </div>
            <Button
                disabled={sendOTPCode.isPending}
                type="submit"
                className="float-right h-12 w-full rounded-[0.75rem] bg-primary-600 px-3 py-5 text-base font-semibold text-[#fff] lg:h-fit lg:px-7 lg:py-4 lg:text-lg"
            >
                {t('verify')}
            </Button>

            <span
                className="mx-auto mt-14 flex cursor-pointer flex-row justify-center gap-1 text-primary-600 underline"
                onClick={() => {
                    setParam([{ name: 'form', value: FormType.getUserName }])
                }}
            >
                <Edit size="1.5rem" variant="Outline" />
                {t('change-email-phone')}
            </span>
            <span
                className="mx-auto mt-8 cursor-pointer text-[#3570DB]"
                onClick={() =>
                    setParam([{ name: 'form', value: FormType.enterPassword }])
                }
            >
                {t('sign-password')}
            </span>
        </form>
    )
}
export default CaptchaCode
