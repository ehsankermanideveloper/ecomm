import { InputWithActionButton } from '@/components/form/inputWithActionButton'
import ShowCaptcha from '@/components/ShowCaptcha/ShowCaptcha'
import { Button } from '@/components/ui/button'
import useQueryParams from '@/hooks/useQueryParams'
import { sendOTP } from '@/queries/auth'
import { useMutation } from '@tanstack/react-query'
import { Refresh } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { useEffect, useState, type FC } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import { v4 as uuidv4 } from 'uuid'
import { FormType } from '.'
import useResponsive from '@/lib/useResponsive'

interface CaptchaFormProps {}

interface IFormInput {
    emailOrPhoneNumber: string
    captchaCode: string
    captchaKey: string
}
const CaptchaForm: FC<CaptchaFormProps> = () => {
    const t = useTranslations()
    const { isDesktop } = useResponsive()
    const [uid, setUid] = useState<string>()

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

    const getUid = () => {
        const newUid = uuidv4()
        setUid(newUid)
    }

    useEffect(() => {
        getUid()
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
            className="flex w-full flex-col gap-6 max-md:h-full"
        >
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
                className="w-full rounded-xl max-md:mt-auto"
            >
                {t('get-code')}
            </Button>
        </form>
    )
}
export default CaptchaForm
