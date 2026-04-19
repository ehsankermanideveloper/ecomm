import { changePassword, TypeOfAction } from '@/queries/auth'
import { useMutation } from '@tanstack/react-query'
import { CloseCircle, Eye, TickCircle } from 'iconsax-react'
import { jwtDecode } from 'jwt-decode'
import { useTranslations } from 'next-intl'
import { useRouter } from 'next/navigation'
import { FC, useEffect, useState } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import { InputPassword } from '../form/InputPassword'
import { Button } from '../ui/button'
import { FormType } from './AuthModal'
import TitlePage from './components/TitlePage'
import useParams, { ParamsEnum } from './hooks/useParams'
import useShowModal from '../ShowModalWithRedux/useShowModal'

interface ChangePasswordFormProps {}

interface IFormInput {
    password: string
    confirmPassword: string
}

const ChangePasswordForm: FC<ChangePasswordFormProps> = ({}) => {
    const t = useTranslations()
    const translateAuth = useTranslations()
    const {
        register,
        handleSubmit,
        setError,
        formState: { errors },
        watch,
    } = useForm<IFormInput>()
    const { param, setParamsFn, clearParams } = useParams()
    const router = useRouter()
    const token = param(ParamsEnum.token) ?? ''

    const { hideModal } = useShowModal()

    const { mutate, isPending } = useMutation({
        mutationFn: changePassword,
        onSuccess: ({ success, snackbar }) => {
            if (success) {
                clearParams()
                setParamsFn({
                    formType: FormType.getUserName,
                })
                hideModal()
            }

            toast[success ? 'success' : 'error'](snackbar?.message)
        },
        onError: (error) => {
            if (error?.message) {
                setError('password', { message: error.message })
            }
        },
    })
    useEffect(() => {
        if (!token || token.length == 0) {
            clearParams()
        }
    }, [token])

    const decoded = jwtDecode<{ exp: number }>(token)
    const [timeLeft, setTimeLeft] = useState<number>(
        decoded.exp - Math.floor(Date.now() / 1000)
    )

    useEffect(() => {
        const intervalId = setInterval(() => {
            setTimeLeft(decoded.exp - Math.floor(Date.now() / 1000))
        }, 1000)

        return () => clearInterval(intervalId)
    }, [decoded.exp])

    useEffect(() => {
        if (timeLeft <= 0) {
            toast.info(t('time-expired'))
            setParamsFn({ formType: FormType.captchaCode })
        }
    }, [timeLeft, router])

    const onSubmit: SubmitHandler<IFormInput> = (data) => {
        if (token) {
            mutate({
                password: data.password,
                token,
            })
        }
    }
    if (!token) {
        setParamsFn({ formType: FormType.getUserNameForgetPassword })
        return null
    }
    const password = watch('password')

    const passwordLengthValid = password?.length >= 8 && password?.length <= 100
    const passwordUpperLowerValid =
        /[A-Z]/.test(password) && /[a-z]/.test(password)
    const passwordNumberSpecialValid =
        /[0-9]/.test(password) || /[^A-Za-z0-9]/.test(password)

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col items-start justify-center gap-4"
        >
            <TitlePage title={t('password-change')} />

            <div className="text-red-500">
                {t('time-left', {
                    minutes: Math.floor(timeLeft / 60),
                    seconds:
                        timeLeft % 60 < 10
                            ? `0${timeLeft % 60}`
                            : timeLeft % 60,
                })}
                : {Math.floor(timeLeft / 60)}:
                {timeLeft % 60 < 10 ? `0${timeLeft % 60}` : timeLeft % 60}{' '}
            </div>

            <InputPassword
                autoFocus
                placeholder="Enter your password"
                button={<Eye className="cursor-pointer" />}
                label="Enter New Password"
                {...register('password', {
                    required: translateAuth('password-required'),
                    validate: {
                        length: (value) =>
                            (value.length >= 8 && value.length <= 100) ||
                            translateAuth('password-character'),
                        upperLower: (value) =>
                            (/[A-Z]/.test(value) && /[a-z]/.test(value)) ||
                            translateAuth('password-include'),
                        numberSpecial: (value) =>
                            /[0-9]/.test(value) ||
                            /[^A-Za-z0-9]/.test(value) ||
                            translateAuth('password-special'),
                    },
                })}
            />
            <section>
                <span
                    className={`flex flex-row gap-1 text-sm font-normal ${passwordLengthValid ? 'text-success-500' : 'text-[#3E5D66]'}`}
                >
                    {passwordLengthValid ? (
                        <TickCircle
                            variant="Bold"
                            className="w-4 overflow-hidden rounded-full text-success-500"
                            size="1rem"
                        />
                    ) : (
                        <CloseCircle
                            variant="Bold"
                            className="w-4 overflow-hidden rounded-full text-error-500"
                            size="1rem"
                        />
                    )}
                    8-100 characters
                </span>
                <span
                    className={`flex flex-row gap-1 text-sm font-normal ${passwordUpperLowerValid ? 'text-success-500' : 'text-[#3E5D66]'}`}
                >
                    {passwordUpperLowerValid ? (
                        <TickCircle
                            variant="Bold"
                            className="w-4 overflow-hidden rounded-full text-success-500"
                            size="1rem"
                        />
                    ) : (
                        <CloseCircle
                            variant="Bold"
                            className="w-4 overflow-hidden rounded-full text-error-500"
                            size="1rem"
                        />
                    )}
                    Upper & lowercase letters
                </span>
                <span
                    className={`flex flex-row gap-1 text-sm font-normal ${passwordNumberSpecialValid ? 'text-success-500' : 'text-[#3E5D66]'}`}
                >
                    {passwordNumberSpecialValid ? (
                        <TickCircle
                            variant="Bold"
                            className="w-4 overflow-hidden rounded-full text-success-500"
                            size="1rem"
                        />
                    ) : (
                        <CloseCircle
                            variant="Bold"
                            className="w-4 overflow-hidden rounded-full text-error-500"
                            size="1rem"
                        />
                    )}
                    At least one number or special character
                </span>
            </section>

            <InputPassword
                placeholder="Repeat your password"
                label="Repeat the new Password"
                {...register('confirmPassword', {
                    required: 'Please confirm your password',
                    validate: (value) =>
                        value === watch('password') || 'Passwords do not match',
                })}
            />
            {errors.password && (
                <span className="text-red-500">{errors.password.message}</span>
            )}
            {errors.confirmPassword && (
                <span className="text-red-500">
                    {errors.confirmPassword.message}
                </span>
            )}

            <Button
                disabled={isPending}
                type="submit"
                className="float-right h-10 w-full rounded-[0.75rem] bg-primary-600 px-3 py-5 text-base font-semibold text-[#fff] lg:h-fit lg:px-7 lg:py-4 lg:text-lg"
            >
                {t('password-change')}
            </Button>
        </form>
    )
}
export default ChangePasswordForm
