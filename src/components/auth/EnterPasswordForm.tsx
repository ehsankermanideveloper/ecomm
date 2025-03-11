'use client'
import { loginByPassword, TypeOfAction, useSendOTP } from '@/queries/auth'
import { login } from '@/redux/auth/authSlice'
import { useAppDispatch } from '@/redux/store'
import { useMutation } from '@tanstack/react-query'
import { Edit } from 'iconsax-react'

import { usePathname, useRouter } from '@/navigation'
import { useTranslations } from 'next-intl'
import { ReactNode, useEffect, useState, type FC } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import { v4 as uuidv4 } from 'uuid'

import Captcha from '../captcha'
import { InputPassword } from '../form/InputPassword'
import { InputWithActionButton } from '../form/inputWithActionButton'
import { Button } from '../ui/button'
import useParams, { ParamsEnum } from './hooks/useParams'
import useLoading from '@/hooks/useLoading'
import { FormType } from './AuthModal'

interface EnterPasswordFormProps {
    redirect?: boolean
}
interface IFormInput {
    password: string
    captchaCode: string
    captchaKey: string
}
const EnterPasswordForm: FC<EnterPasswordFormProps> = ({ redirect = true }) => {
    const t = useTranslations()
    const pathname = usePathname()
    const translateAuth = useTranslations()
    const { setLoading } = useLoading()

    const [uid, setUid] = useState<string>()
    const [captcha, setCaptcha] = useState<ReactNode>()

    const { data, mutate: sendCode } = useSendOTP()

    const {
        register,
        handleSubmit,
        setError,
        formState: { errors },
    } = useForm<IFormInput>()

    const { param, setParamsFn, clearParams } = useParams()
    const dispatch = useAppDispatch()
    const router = useRouter()

    const emailOrPhoneNumber = param(ParamsEnum.emailOrPhoneNumber) ?? ''
    const needCaptcha = param(ParamsEnum.needCaptcha) === 'true' ? true : false

    const { mutate, isPending } = useMutation({
        mutationFn: loginByPassword,
        onMutate: () => {
            setLoading(true)
        },
        onSuccess: ({ result, success, snackbar, error }) => {
            if (error?.code === 9014) {
                setLoading(false)
                setParamsFn({ needCaptcha: true })
                setError('password', {
                    type: 'manual',
                    message: snackbar?.message,
                })
            }
            if (!success) {
                setLoading(false)
                setError('password', {
                    type: 'manual',
                    message: snackbar?.message,
                })
                return
            }
            if (result?.token) {
                dispatch(login(result.token))
                    .then(async () => {
                        clearParams()
                        if (redirect) {
                            // @ts-expect-error
                            router.push(`/${backUrl ?? '/'}`)
                        } else {
                            router.replace(pathname)
                        }
                    })
                    .finally(() => {
                        setLoading(false)
                    })
            }
        },
        onError: (error) => {
            setError('password', {
                type: 'manual',
                message: error?.message,
            })
        },
        
    })

    const onSubmit: SubmitHandler<IFormInput> = (data) =>
        mutate({ ...data, captchaKey: uid, emailOrPhoneNumber })

    const generateCaptcha = async () => {
        const newUid = await uuidv4()
        setCaptcha(<Captcha uid={newUid} />)
        setUid(newUid)
    }

    useEffect(() => {
        if (needCaptcha) {
            generateCaptcha()
        }
    }, [])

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
                onClick={() => setParamsFn({ formType: FormType.getUserName })}
            >
                <Edit size="1.5rem" variant="Outline" />
                {t('change-email-phone')}
            </span>

            {needCaptcha && (
                <>
                    {captcha}
                    <div className="flex w-full flex-col">
                        <InputWithActionButton
                        style={{direction:'ltr'}}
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
                </>
            )}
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
                    setParamsFn({
                        formType: FormType.getUserNameForgetPassword,
                        type: TypeOfAction.FORGOTPASSWORD,
                    })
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
                onClick={() =>
                    needCaptcha
                        ? setParamsFn({
                              formType: FormType.captchaCode,
                          })
                        : sendCode({ emailOrPhoneNumber })
                }
            >
                {t('sign-otp')}
            </span>
        </form>
    )
}
export default EnterPasswordForm
