'use client'

import { useEffect, useMemo, type FC } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

import { Button } from '@/components/ui/button'
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'
import { userCheck } from '@/queries/user/getUserData'
import useUserData from '@/queries/user/useUserData'
import { useMutation } from '@tanstack/react-query'
import { Sms } from 'iconsax-react'
import { useTranslations } from 'next-intl'

import { FormType } from '@/components/auth/AuthModal'
import useParams from '@/components/auth/hooks/useParams'
import { sendOTP } from '@/queries/auth'
import useResponsive from '@/lib/useResponsive'

interface GetPhoneNumberFormProps {
    className?: string
}

const GetEmailForm: FC<GetPhoneNumberFormProps> = ({ className }) => {
    const t = useTranslations()
    const { user: userData } = useUserData()
    const { setParamsFn } = useParams()
    const { isDesktop } = useResponsive()
    const userEmail = userData?.user?.email

    const formSchema = useMemo(
        () =>
            z.object({
                email: z
                    .string()
                    .min(1, { message: t('message-email-required') })
                    .regex(
                        /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        t('message-email-valid')
                    ),
            }),
        [t]
    )

    type FormSchemaType = z.infer<typeof formSchema>

    const form = useForm<FormSchemaType>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            email: userEmail ?? '',
        },
    })

    useEffect(() => {
        if (userEmail) {
            form.setValue('email', userEmail)
        }
    }, [userEmail, form])

    const { handleSubmit, getValues, watch } = form

    const { data, error, isSuccess, isPending, mutate } = useMutation({
        mutationFn: ({
            emailOrPhoneNumber,
        }: {
            emailOrPhoneNumber: string
        }) => {
            return userCheck({ emailOrPhoneNumber })
        },
    })

    const sendOTPCode = useMutation({
        mutationFn: sendOTP,
    })

    const onSubmit: SubmitHandler<FormSchemaType> = (formData, e) => {
        e?.preventDefault()

        mutate({ emailOrPhoneNumber: formData.email })
    }

    useEffect(() => {
        if (
            isSuccess &&
            data?.success &&
            data?.result?.available === false &&
            data?.result?.needCaptcha === true
        ) {
            setParamsFn({
                emailOrPhoneNumber: getValues('email'),
                formType: FormType.captchaCode,
            })
        } else if (
            isSuccess &&
            data?.success &&
            data?.result?.available === false &&
            data?.result?.needCaptcha === false
        ) {
            sendOTPCode.mutate({
                emailOrPhoneNumber: getValues('email'),
                otpRequired: true,
            })
            setParamsFn({
                emailOrPhoneNumber: getValues('email'),
                formType: FormType.getVerificationCode,
            })
        } else if (
            isSuccess &&
            data?.success &&
            data?.result?.available === true
        ) {
            form.setError('email', {
                message: t('email-used'),
            })
        }
        if (data?.snackbar?.message)
            form.setError('email', { message: data?.snackbar?.message })
    }, [isSuccess, data, error, isPending, getValues, setParamsFn, t, form])

    const emailValue = watch('email')

    return (
        <Form {...form}>
            <form
                onSubmit={handleSubmit(onSubmit)}
                className={cn(
                    'flex w-full flex-col gap-6 max-md:h-full md:max-w-md',
                    className
                )}
            >
                {isDesktop && (
                    <div>
                        <p className="text-lg font-semibold text-grayscale-950">
                            {userEmail ? t('edit-email') : t('add-email')}
                        </p>
                        <p className="text-sm font-medium text-grayscale-700">
                            {t('edit-description')}
                        </p>
                    </div>
                )}

                <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>{t('new-email')}</FormLabel>
                            <div className="relative flex w-full items-center">
                                <FormControl>
                                    <Input
                                        {...field}
                                        className="peer ltr:pr-10 rtl:pl-10"
                                        style={{ direction: 'ltr' }}
                                        placeholder="someone@example.com"
                                        autoFocus
                                        type="email"
                                        inputMode="email"
                                    />
                                </FormControl>
                                <div className="pointer-events-none absolute inset-y-0 end-0 flex items-center justify-center pe-3 text-grayscale-500">
                                    <Sms size={20} variant="Outline" />
                                </div>
                            </div>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <Button
                    disabled={isPending || !emailValue}
                    type="submit"
                    variant="default"
                    className="w-full rounded-xl max-md:mt-auto"
                >
                    {t('get-code')}
                </Button>
            </form>
        </Form>
    )
}

export default GetEmailForm
