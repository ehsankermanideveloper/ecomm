import { FormType } from '@/components/auth/AuthModal'
import useParams, { ParamsEnum } from '@/components/auth/hooks/useParams'
import Captcha from '@/components/captcha'
import { InputWithActionButton } from '@/components/form/inputWithActionButton'
import { Button } from '@/components/ui/button'
import { sendOTP } from '@/queries/auth'
import { useMutation } from '@tanstack/react-query'
import { useTranslations } from 'next-intl'
import { ReactNode, useEffect, useState, type FC } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import { v4 as uuidv4 } from 'uuid'

interface CaptchaFormProps {}

interface IFormInput {
    emailOrPhoneNumber: string
    captchaCode: string
    captchaKey: string
}
const CaptchaForm: FC<CaptchaFormProps> = () => {
    const t = useTranslations()
    const [uid, setUid] = useState<string>()
    const [captcha, setCaptcha] = useState<ReactNode>()
    const { param, setParamsFn } = useParams()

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
                    setParamsFn({ formType: FormType.getVerificationCode })
                    // setParam([
                    //     { name: 'form', value: FormType.getVerificationCode },
                    //     {
                    //         name: 'email',
                    //         value: param('email') || '',
                    //     },
                    // ])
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
            emailOrPhoneNumber: param(ParamsEnum.emailOrPhoneNumber) || '',
        })
    }

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex w-full flex-col gap-6"
        >
            {captcha}
            <div className="flex w-full flex-col">
                <InputWithActionButton
                    style={{ direction: 'ltr' }}
                    autoFocus
                    placeholder="----"
                    label={t('captcha-code')}
                    {...register('captchaCode')}
                />
                {errors.captchaCode && (
                    <span className="text-red-500">
                        {errors.captchaCode.message}
                    </span>
                )}
            </div>
            <Button
                disabled={sendOTPCode?.isPending}
                type="submit"
                variant="default"
                className="w-full rounded-xl"
            >
                {t('get-code')}
            </Button>
        </form>
    )
}
export default CaptchaForm
