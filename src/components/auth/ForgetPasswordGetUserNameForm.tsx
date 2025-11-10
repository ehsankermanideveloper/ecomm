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
import { forgotPassword } from '@/queries/auth/forgotPassword'
import { InputType } from './VerifyEmailOrMobile'
import useUserData from '@/queries/user/useUserData'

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
    const { userData } = useUserData()
    const {
        watch,
        register,
        handleSubmit,
        setValue,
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
    const typeOfUserName = param(ParamsEnum.typeOfUserName)

    const emailOrPhoneNumber = param(ParamsEnum.emailOrPhoneNumber) ?? ''

    useEffect(() => {
        if (emailOrPhoneNumber)
            setValue('emailOrPhoneNumber', emailOrPhoneNumber)
    }, [])
    const { data, error, isSuccess, isPending, mutate } = useMutation({
        mutationFn: forgotPassword,
    })

    const onSubmit: SubmitHandler<IFormInput> = async (data) => {
        mutate({ emailOrPhoneNumber: data.emailOrPhoneNumber })
    }

    useEffect(() => {
        if (isSuccess && data?.success === true) {
            sendCode({ emailOrPhoneNumber })
        } else if (!data?.success)
            setError('emailOrPhoneNumber', {
                message: data?.snackbar?.message,
            })
    }, [isSuccess, data, error, isPending])

    useEffect(() => {
        if (!sendCodeResult?.success)
            setError('emailOrPhoneNumber', {
                message: sendCodeResult?.snackbar?.message,
            })
        if (sendCodeResult?.success === true) {
            setParamsFn({
                formType: FormType.verifyUserForChangePassword,
                type: TypeOfAction.FORGOTPASSWORD,
                emailOrPhoneNumber: getValues('emailOrPhoneNumber'),
                codeTime: sendCodeResult?.result?.ts,
                ttl: sendCodeResult?.result?.ttl,
            })
        }
    }, [sendCodeResult])

    const validateInput = (value: string) => {
        if (!value) return t('message-email-required')
        if (emailRegex.test(value) || phoneNumberRegex.test(value)) return true
        return t('message-email-valid')
    }

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col items-start justify-center gap-4"
        >
            <div className="flex flex-col justify-start gap-1">
                <TitlePage title={t('forgot-password')} />
                <Description
                    description={t(
                        'Use-your-registered-phone-number-to-get-back-into-your-account'
                    )}
                />
            </div>
            <div className="flex w-full flex-col">
                <InputWithActionButton
                    placeholder={'+93-7XX-XXX-XXX'}
                    label={t('Mobile-number-or-Email-Address')}
                    className="direction-alternate-reverse"
                    value={watch('emailOrPhoneNumber')}
                    autoFocus
                    style={{ direction: 'ltr' }}
                    {...register('emailOrPhoneNumber', {
                        validate: validateInput,
                    })}
                />
                {errors.emailOrPhoneNumber && (
                    <span className="text-red-500">
                        {errors?.emailOrPhoneNumber?.message}
                    </span>
                )}
                {/* <PhoneNumberInput
                    value={watch('emailOrPhoneNumber')}
                    label={t('phone-number')}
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
                /> */}
            </div>
            <Button
                disabled={isPending || sendingCode}
                loading={sendingCode || isPending}
                type="submit"
                className="float-right h-10 w-full rounded-[0.75rem] bg-primary-600 px-3 text-base font-semibold capitalize text-[#fff] lg:h-fit lg:px-7 lg:text-lg"
            >
                {typeOfUserName === InputType.VerifyEmail ? (
                    <TitlePage title={t('Verify-Email-Address')} />
                ) : (
                    <TitlePage title={t('verify-mobile-number')} />
                )}
            </Button>
            {!(userData?.phone || userData?.email) && (
                <Description
                    className="mx-auto mt-10"
                    description={
                        <>
                            {t('remember-your-password')}
                            <span
                                className="cursor-pointer font-semibold text-primary-600 underline"
                                onClick={() =>
                                    setParamsFn({
                                        formType: FormType.getUserName,
                                    })
                                }
                            >
                                {t('sign-in')}
                            </span>
                        </>
                    }
                />
            )}
        </form>
    )
}
export default ForgetPasswordGetUserNameForm
