'use client'
import useQueryParams from '@/hooks/useQueryParams'
import { loginByPassword, sendOTP } from '@/queries/auth'
import { login } from '@/redux/auth/authSlice'
import { useAppDispatch } from '@/redux/store'
import { useMutation } from '@tanstack/react-query'
import { Edit } from 'iconsax-react'

import { usePathname, useRouter } from '@/navigation'
import { useTranslations } from 'next-intl'
import { useEffect, type FC } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import { FormType } from '.'
import { InputPassword } from '../form/InputPassword'
import { Button } from '../ui/button'

interface EnterPasswordFormProps {
    redirect?: boolean
}
interface IFormInput {
    password: string
}
const EnterPasswordForm: FC<EnterPasswordFormProps> = ({ redirect = true }) => {
    const t = useTranslations()
    const pathname = usePathname()
    const translateAuth = useTranslations('auth')
    const {
        register,
        handleSubmit,
        setError,
        formState: { errors },
    } = useForm<IFormInput>()
    const { param, setParam } = useQueryParams()
    const dispatch = useAppDispatch()
    const router = useRouter()
    const backUrl = param('backUrl')
    const captcha = param('captcha')
    const emailOrPhoneNumber = param('emailOrPhoneNumber')

    const { data, isError, isSuccess, mutate, isPending, error } = useMutation({
        mutationFn: loginByPassword,
    })

    const { data: sendCodeData, mutate: sendCode } = useMutation({
        mutationFn: sendOTP,
    })

    useEffect(() => {
        if (sendCodeData?.success) {
            setParam([
                {
                    name: 'form',
                    value: captcha
                        ? FormType.captchaCode
                        : FormType.getVerificationCode,
                },
                { name: 'type', value: 'SIGNIN' },
            ])
        }
    }, [sendCodeData])


    const handleSendCode=()=>{
      if(captcha&&emailOrPhoneNumber)
        sendCode({emailOrPhoneNumber})
    else 
    setParam([
        {
            name: 'form',
            value: captcha
                ? FormType.captchaCode
                : FormType.getVerificationCode,
        },
        { name: 'type', value: 'SIGNIN' },
    ])

    }

    const onSubmit: SubmitHandler<IFormInput> = (data) =>
        mutate({
            emailOrPhoneNumber: param('emailOrPhoneNumber') ?? '',
            password: data.password,
        })

    useEffect(() => {
        if (isSuccess && data?.result?.token) {
            dispatch(login(data?.result?.token)).then(async () => {
                if (redirect) {
                    // @ts-expect-error
                    router.push(`/${backUrl ?? '/'}`)
                } else {
                    router.replace(pathname)
                    setTimeout(() => {
                        window.location.reload()
                    }, 10)
                }
            })
        }
        if (isError && error?.message) {
            setError('password', {
                type: 'pattern',
                message: error.message,
            })
        }
    }, [data, isError, isSuccess, error])

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col items-start justify-center gap-4"
        >
            <span className="text-3xl font-bold">
                {translateAuth('password-title')}
            </span>
            <span
                className="flex cursor-pointer flex-row justify-start gap-1 text-primary-600 underline"
                onClick={() =>
                    setParam([{ name: 'form', value: FormType.getUserName }])
                }
            >
                <Edit size="1.5rem" variant="Outline" />
                {t('change-email-phone')}
            </span>

            <div className="flex w-full flex-col">
                <InputPassword
                    autoFocus
                    placeholder={translateAuth('password-title')}
                    label={t('password')}
                    {...register('password', {
                        required: translateAuth('password-required'),
                    })}
                />
                {errors.password && (
                    <span className="text-red-500">
                        {errors.password.message}
                    </span>
                )}
            </div>
            <span
                className="cursor-pointer text-[#3570DB]"
                onClick={() =>
                    setParam([
                        {
                            name: 'form',
                            value: FormType.getUserNameForgetPassword,
                        },
                    ])
                }
            >
                {t('password-forget')}
            </span>
            <Button
                disabled={isPending}
                type="submit"
                className="float-right h-12 w-full rounded-[0.75rem] bg-primary-600 px-3 py-5 text-base font-semibold text-[#fff] lg:h-fit lg:px-7 lg:py-4 lg:text-lg"
            >
                {t('sign-in')}
            </Button>
            <span
                className="mx-auto cursor-pointer text-[#3570DB]"
                onClick={handleSendCode}
            >
                {t('sign-otp')}
            </span>
        </form>
    )
}
export default EnterPasswordForm
