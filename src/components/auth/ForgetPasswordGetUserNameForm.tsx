import useLoading from '@/hooks/useLoading'
import { emailRegex, phoneNumberRegex } from '@/lib/regex'
import { checkUser, TypeOfAction, useSendOTP } from '@/queries/auth'
import { useMutation } from '@tanstack/react-query'
import { useTranslations } from 'next-intl'
import { useEffect, type FC } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import { InputWithActionButton } from '../form/inputWithActionButton'
import { Button } from '../ui/button'
import useParams, { ParamsEnum } from './hooks/useParams'
import { FormType } from './AuthModal'
import TitlePage from './components/TitlePage'
import Description from './components/Description'
import { PhoneNumberInput } from '../form/phoneNumberInput'

interface ForgetPasswordGetUserNameFormProps {
    className?: string
}
interface IFormInput {
    emailOrPhoneNumber: string
}

const ForgetPasswordGetUserNameForm: FC<ForgetPasswordGetUserNameFormProps> = ({
    className,
}) => {
    const t = useTranslations()
    const translateAuth = useTranslations()
    const {
        register,
        handleSubmit,
        setValue,
        setError,
        formState: { errors },
    } = useForm<IFormInput>()
    const {
        data: sendCodeResult,
        isPending: sendingCode,
        mutate: sendCode,
    } = useSendOTP()
    const { param, setParamsFn } = useParams()
    const { setLoading } = useLoading()

    const emailOrPhoneNumber = param(ParamsEnum.emailOrPhoneNumber) ?? ''

    const { data, error, isSuccess, isPending, mutate } = useMutation({
        mutationFn: checkUser,
    })

    useEffect(() => {
        setLoading(isPending)
    }, [isPending])

    const onSubmit: SubmitHandler<IFormInput> = async (data) => {
        mutate({ emailOrPhoneNumber: data.emailOrPhoneNumber })
    }

    useEffect(() => {
        if (isSuccess && data?.result?.available === true) {
            if (data.result.needCaptcha)
                setParamsFn({
                    emailOrPhoneNumber,
                    formType: FormType.captchaCode,
                    type: TypeOfAction.FORGOTPASSWORD,
                })
            else {
                setParamsFn({
                    emailOrPhoneNumber,
                    type: TypeOfAction.FORGOTPASSWORD,
                })
                sendCode({ emailOrPhoneNumber })
            }
        }
        if (isSuccess && data?.result?.available === false) {
            setError('emailOrPhoneNumber', {
                message: data?.snackbar?.message,
            })
        }

        if (data?.snackbar?.message)
            setError('emailOrPhoneNumber', { message: data?.snackbar?.message })
    }, [isSuccess, data, error, isPending])

    const validateInput = (value: string) => {
        if (!value) return 'Email or phone is required'
        if (emailRegex.test(value) || phoneNumberRegex.test(value)) return true
        return 'Please enter a valid email address.'
    }

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col items-start justify-center gap-4"
        >
            <div className="flex flex-col justify-start gap-1">
                <TitlePage title={t('forgot-password')} />
                <Description
                    description={translateAuth(
                        'Use-your-registered-phone-number-to-get-back-into-your-account'
                    )}
                />
            </div>
            <div className="flex w-full flex-col">
                <PhoneNumberInput
                    label={t('Phone-Number')}
                    style={{ direction: 'ltr' }}
                    {...register('emailOrPhoneNumber', {
                        required: {
                            message: t('ThisFieldIsRequired'),
                            value: true,
                        },
                    })}
                    onChangeValue={(e) =>
                        setValue(
                            'emailOrPhoneNumber',
                            `${e.country?.phonePrefix}${e.number}`
                        )
                    }
                    error={errors?.emailOrPhoneNumber?.message}
                />
            </div>
            <Button
                disabled={isPending}
                type="submit"
                className="float-right h-12 w-full rounded-[0.75rem] bg-primary-600 px-3 py-5 text-base font-semibold capitalize text-[#fff] lg:h-fit lg:px-7 lg:py-4 lg:text-lg"
            >
                {t('verify-mobile-number')}
            </Button>
            <Description
                className="mx-auto mt-10"
                description={
                    <>
                        {t('remember-your-password')}
                        <span
                            className="cursor-pointer font-semibold text-primary-600 underline"
                            onClick={() =>
                                setParamsFn({ formType: FormType.getUserName })
                            }
                        >
                            {t('sign-in')}
                        </span>
                    </>
                }
            />
        </form>
    )
}
export default ForgetPasswordGetUserNameForm
