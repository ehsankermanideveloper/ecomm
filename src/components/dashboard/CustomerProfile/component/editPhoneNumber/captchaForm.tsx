import Captcha from '@/components/captcha'
import { InputWithActionButton } from '@/components/form/inputWithActionButton'
import { Button } from '@/components/ui/button'
import useQueryParams from '@/hooks/useQueryParams'
import { sendOTP } from '@/queries/auth'
import { useMutation } from '@tanstack/react-query'
import { ReactNode, useEffect, useState, type FC } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import { v4 as uuidv4 } from 'uuid'
import { FormType } from '.'
import { useTranslations } from 'next-intl'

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
    const { param, setParam } = useQueryParams()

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
                            name: 'PhoneNumber',
                            value: param('PhoneNumber') || '',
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
            emailOrPhoneNumber: param('PhoneNumber') || '',
        })
    }

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-6 md:min-w-[31.25rem]"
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
