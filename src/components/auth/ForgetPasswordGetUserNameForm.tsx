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
        getValues,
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
            <span className="text-3xl font-bold">{t('password-change')}</span>
            <span className="text-lg font-normal text-[#4B737E]">
                {translateAuth('password-change-description')}
            </span>
            <div className="flex w-full flex-col">
                <InputWithActionButton
                    defaultValue={emailOrPhoneNumber || ''}
                    style={{ direction: 'ltr' }}
                    autoFocus
                    placeholder="test@gmail.com"
                    label={translateAuth('label')}
                    {...register('emailOrPhoneNumber', {
                        validate: validateInput,
                    })}
                />
                {errors.emailOrPhoneNumber && (
                    <span className="text-red-500">
                        {errors.emailOrPhoneNumber.message}
                    </span>
                )}
            </div>
            <Button
                disabled={isPending}
                type="submit"
                className="float-right h-12 w-full rounded-[0.75rem] bg-primary-600 px-3 py-5 text-base font-semibold capitalize text-[#fff] lg:h-fit lg:px-7 lg:py-4 lg:text-lg"
            >
                {t('confirm')}
            </Button>
        </form>
    )
}
export default ForgetPasswordGetUserNameForm
