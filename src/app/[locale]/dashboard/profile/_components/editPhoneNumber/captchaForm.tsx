import { InputWithActionButton } from '@/components/form/inputWithActionButton'
import ShowCaptcha from '@/components/ShowCaptcha/ShowCaptcha'
import { Button } from '@/components/ui/button'
import useResponsive from '@/lib/useResponsive'
import { sendOTP } from '@/queries/auth'
import { useMutation } from '@tanstack/react-query'
import { Refresh } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { useCallback, useEffect, useState, type FC } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import { v4 as uuidv4 } from 'uuid'
import type { ContactType } from './types'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'

interface CaptchaFormProps {
    /** When provided (e.g. edit-phone flow), used instead of URL params and onSuccess is called on success */
    emailOrPhoneNumber: string
    onSuccess?: (ttl?: number) => void
    handleClose?: () => void
    /** 'phone' or 'email' – used for title/description. Defaults to 'phone' when emailOrPhoneNumber looks like email */
    contactType?: ContactType
}

interface IFormInput {
    captchaCode: string
    captchaKey: string
}

const CaptchaForm: FC<CaptchaFormProps> = ({
    emailOrPhoneNumber,
    onSuccess,
    handleClose,
    contactType = 'phone',
}) => {
    const t = useTranslations()
    const { isDesktop } = useResponsive()
    const [uid, setUid] = useState<string>()

    const {
        register,
        handleSubmit,
        setError,
        clearErrors,
        formState: { errors },
    } = useForm<IFormInput>()

    const sendOTPCode = useMutation({
        mutationFn: (data: { captchaCode: string; captchaKey: string }) =>
            sendOTP({
                emailOrPhoneNumber,
                captchaCode: data.captchaCode,
                captchaKey: data.captchaKey,
            }),
        onSuccess: (data) => {
            if (data?.success) {
                if (onSuccess) {
                    onSuccess(data?.result?.ttl)
                }
            } else {
                setError('captchaCode', {
                    type: 'manual',
                    message: data?.snackbar?.message ?? t('captcha-code'),
                })
                setUid(uuidv4())
            }
        },
        onError: (err: Error) => {
            setError('captchaCode', {
                type: 'manual',
                message: err.message,
            })
            setUid(uuidv4())
        },
    })

    const refreshCaptcha = useCallback(() => {
        setUid(uuidv4())
        clearErrors('captchaCode')
    }, [clearErrors])

    useEffect(() => {
        setUid(uuidv4())
    }, [])

    const onSubmit: SubmitHandler<IFormInput> = (data, e) => {
        e?.preventDefault()
        if (!emailOrPhoneNumber) {
            setError('captchaCode', {
                type: 'manual',
                message: t('message-email-required'),
            })
            return
        }
        sendOTPCode.mutate({
            captchaCode: data.captchaCode,
            captchaKey: uid || '',
        })
    }

    const titleKey =
        contactType === 'email' ? 'edit-email' : 'edit-phone-number'
    const descriptionKey =
        contactType === 'email'
            ? 'edit-description'
            : 'enter-captcha-to-continue'

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex w-full flex-col gap-6 max-md:h-full"
        >
            {isDesktop && (
                <div>
                    <p className="text-lg font-semibold text-grayscale-950">
                        {t(titleKey)}
                    </p>
                    <p className="text-sm font-medium text-grayscale-700">
                        {t(descriptionKey)}
                    </p>
                </div>
            )}

            <div className="space-y-2 text-grayscale-700">
                <Label>{t('captcha-code')}</Label>
                <div className="flex rounded-lg border border-grayscale-200">
                    <Input
                        {...register('captchaCode')}
                        placeholder="-------"
                        style={{ direction: 'ltr' }}
                        autoFocus
                        className="flex-1 border-none text-start"
                    />
                    <div className="flex items-center justify-center">
                        <ShowCaptcha
                            uid={uid}
                            className="h-10 border-none p-0 [&_svg]:h-10 [&_svg]:h-12"
                        />
                        <Button
                            type="button"
                            variant="ghost"
                            onClick={refreshCaptcha}
                            className="h-10 w-10 p-0 text-grayscale-700"
                            aria-label={t('captcha-code')}
                        >
                            <Refresh size={20} />
                        </Button>
                    </div>
                </div>

                {errors.captchaCode && (
                    <span className="text-error-500">
                        {errors.captchaCode.message}
                    </span>
                )}
            </div>
            <Button
                disabled={sendOTPCode.isPending}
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
