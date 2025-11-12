'use client'
import { loginByPassword, TypeOfAction, useSendOTP } from '@/queries/auth'
import { login } from '@/redux/auth/authSlice'
import { useAppDispatch } from '@/redux/store'
import { useMutation } from '@tanstack/react-query'

import { useTranslations } from 'next-intl'
import { ReactNode, useEffect, useState, type FC } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import { v4 as uuidv4 } from 'uuid'

import useLoading from '@/hooks/useLoading'
import Captcha from '../captcha'
import { InputPassword } from '../form/InputPassword'
import { Button } from '../ui/button'
import { FormType } from './AuthModal'
import Description from './components/Description'
import TitlePage from './components/TitlePage'
import useParams, { ParamsEnum } from './hooks/useParams'
import useShowModal from '../ShowModalWithRedux/useShowModal'
import useUserData from '@/queries/user/useUserData'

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
    const { userData } = useUserData()

    const translateAuth = useTranslations()
    const { setLoading } = useLoading()

    const [uid, setUid] = useState<string>()
    const [captcha, setCaptcha] = useState<ReactNode>()
    const { hideModal } = useShowModal()

    const { data, mutate: sendCode } = useSendOTP()

    useEffect(() => {
        if (data?.success === true) {
            setParamsFn({
                codeTime: data?.result?.ts,
                ttl: data.result?.ttl,
                formType: FormType.getVerificationCode,
                message: data?.result?.message,
            })
        }
        if (!data?.success && data?.error?.code === 9014)
            setParamsFn({ needCaptcha: true, formType: FormType.captchaCode })
    }, [data])

    const {
        register,
        handleSubmit,
        setError,
        formState: { errors },
    } = useForm<IFormInput>()

    const { param, setParamsFn, clearParams } = useParams()
    const dispatch = useAppDispatch()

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
                setTimeout(() => {
                    dispatch(
                        login({ ...result?.token, userInit: result?.userInit })
                    ).finally(() => {
                        clearParams()
                        setLoading(false)
                        hideModal()
                    })
                }, 200)
                hideModal()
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

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col items-start justify-center gap-4"
        >
            <div className="flex w-full flex-col justify-start">
                <TitlePage title={translateAuth('welcome-back')} />
                <span
                    dir="ltr"
                    className="cursor-pointer text-primary-600 underline"
                    onClick={() => {
                        if (userData?.phone || userData?.email) return
                        setParamsFn({
                            formType: FormType.getUserName,
                        })
                    }}
                >
                    {` ${emailOrPhoneNumber} `}
                </span>

                <Description
                    className="w-full"
                    description={t(
                        'Please-enter-your-password-to-access-your-account'
                    )}
                />
            </div>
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

            <div className="flex w-full flex-row justify-end">
                <span
                    className="float-end cursor-pointer text-[#3570DB] underline"
                    onClick={() =>
                        setParamsFn({
                            formType: FormType.getUserNameForgetPassword,
                            type: TypeOfAction.FORGOTPASSWORD,
                        })
                    }
                >
                    {t('password-forget')}
                </span>
            </div>
            <Button
                disabled={isPending}
                type="submit"
                className="float-right h-10 w-full rounded-[0.75rem] bg-primary-600 px-3 text-base font-semibold text-[#fff] lg:h-fit lg:px-7 lg:text-lg"
            >
                {t('sign-in')}
            </Button>
            <span
                className="mx-auto mt-10 cursor-pointer text-[#3570DB]"
                onClick={() =>
                    needCaptcha
                        ? setParamsFn({
                              formType: FormType.captchaCode,
                          })
                        : sendCode({ emailOrPhoneNumber, otpRequired: true })
                }
            >
                {t('sign-otp')}
            </span>
        </form>
    )
}
export default EnterPasswordForm
