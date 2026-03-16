'use client'

import { InputWithActionButton } from '@/components/form/inputWithActionButton'
import ShowCaptcha from '@/components/ShowCaptcha/ShowCaptcha'
import { Button } from '@/components/ui/button'
import { sendCodeToCurrentPhone } from '@/queries/user/getUserData'
import { useMutation } from '@tanstack/react-query'
import { Refresh } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { useEffect, useState, type FC } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import { v4 as uuidv4 } from 'uuid'
import useUserData from '@/queries/user/useUserData'

interface CaptchaFormProps {
    onSuccess?: () => void
    handleClose?: () => void
}

interface IFormInput {
    captchaCode: string
    captchaKey: string
}

const CaptchaForm: FC<CaptchaFormProps> = ({ onSuccess, handleClose }) => {
    const t = useTranslations()
    const [uid, setUid] = useState<string>()
    const { user } = useUserData()
    const currentPhone = user?.user?.phone || ''

    const {
        register,
        handleSubmit,
        setError,
        formState: { errors },
    } = useForm<IFormInput>()

    const sendOTPCode = useMutation({
        mutationFn: sendCodeToCurrentPhone,
        onSuccess: (data) => {
            if (data?.success) {
                onSuccess?.()
            } else {
                setError('captchaCode', {
                    type: 'manual',
                    message: data?.snackbar?.message || 'Failed to send code',
                })
            }
        },
        onError: () => {
            setError('captchaCode', {
                type: 'manual',
                message: 'Something went wrong!',
            })
        },
    })

    const getUid = () => {
        const newUid = uuidv4()
        setUid(newUid)
    }

    useEffect(() => {
        getUid()
    }, [])

    const onSubmit: SubmitHandler<IFormInput> = (data) => {
        // For now, just call onSuccess since captcha verification is handled differently
        // In a real implementation, you would send the captcha code to the API
        onSuccess?.()
    }

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex w-full flex-col gap-6 max-md:h-full"
        >
            <div className="flex flex-col items-center gap-2 text-center">
                <h3 className="text-lg font-semibold text-grayscale-950">
                    {t('verify-its-you')}
                </h3>
                <p className="text-sm text-grayscale-700">
                    {t.rich('enter-captcha-to-continue', {
                        phone: () => (
                            <span className="text-primary-500" dir="ltr">
                                {currentPhone}
                            </span>
                        ),
                    })}
                </p>
            </div>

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

            <div className="flex flex-col gap-3">
                <Button
                    disabled={sendOTPCode?.isPending}
                    type="submit"
                    variant="default"
                    className="w-full rounded-xl max-md:mt-auto"
                >
                    {t('submit')}
                </Button>

                <Button
                    type="button"
                    variant="secondary"
                    className="w-full rounded-xl"
                    onClick={handleClose}
                >
                    {t('cancel')}
                </Button>
            </div>
        </form>
    )
}

export default CaptchaForm
