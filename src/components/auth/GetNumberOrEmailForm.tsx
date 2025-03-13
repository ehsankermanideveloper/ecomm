'use client'
import { emailRegex, phoneNumberRegex } from '@/lib/regex'
import { cn } from '@/lib/utils'
import { TypeOfAction, useSendOTP } from '@/queries/auth'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { useEffect, type FC } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import mainAuth from '../../../public/images/auth/mainAuth.svg'
import { InputWithActionButton } from '../form/inputWithActionButton'
import { Button } from '../ui/button'
import { FormType } from './AuthModal'
import useParams from './hooks/useParams'

interface GetNumberOrEmailFormProps {
    className?: string
}

interface IFormInput {
    emailOrPhoneNumber: string
}

const GetNumberOrEmailForm: FC<GetNumberOrEmailFormProps> = ({ className }) => {
    const t = useTranslations()
    const translateAuth = useTranslations()

    const {
        watch,
        register,
        getValues,
        setError,
        handleSubmit,
        formState: { errors },
    } = useForm<IFormInput>()

    const { setParamsFn } = useParams()

    const {
        data: sendCodeResult,
        isPending: sendingCode,
        mutate: sendCode,
    } = useSendOTP()

    useEffect(() => {
        if (!sendCodeResult?.success) {
            setError('emailOrPhoneNumber', {
                message: sendCodeResult?.snackbar?.message,
            })
        }
        if (sendCodeResult?.success) {
            setParamsFn({
                formType: FormType.getVerificationCode,
            })
        }
    }, [sendCodeResult])

    // const { isPending, mutate } = useMutation({
    //     mutationFn: checkUser,
    //     onSuccess: ({ result, success, snackbar }) => {
    //         if (!success) {
    //             setError('emailOrPhoneNumber', {
    //                 type: 'manual',
    //                 message: snackbar?.message,
    //             })
    //             return
    //         }
    //         if (!result?.available) {
    //             setError('emailOrPhoneNumber', {
    //                 type: 'manual',
    //                 message: t('user-not-found'),
    //             })
    //             return
    //         }
    //         setParamsFn({
    //             type: result?.available
    //                 ? TypeOfAction.SIGNIN
    //                 : TypeOfAction.SIGNUP,
    //         })

    //         if (result?.available && result.hasPassword) {
    //             setParamsFn({
    //                 ...result,
    //                 emailOrPhoneNumber: getValues('emailOrPhoneNumber'),
    //                 formType: FormType.enterPassword,
    //             })
    //             return
    //         }
    //         if (result?.needCaptcha) {
    //             setParamsFn({
    //                 ...result,
    //                 emailOrPhoneNumber: getValues('emailOrPhoneNumber'),
    //                 formType: FormType.captchaCode,
    //             })
    //             return
    //         }

    //         if (result?.available) {
    //             setParamsFn({
    //                 ...result,
    //                 emailOrPhoneNumber: getValues('emailOrPhoneNumber'),
    //                 formType: FormType.getVerificationCode,
    //             })
    //             sendCode({
    //                 emailOrPhoneNumber: getValues('emailOrPhoneNumber'),
    //             })
    //             return
    //         }

    //         setParamsFn({
    //             ...result,
    //             emailOrPhoneNumber: getValues('emailOrPhoneNumber'),
    //             formType: FormType.getVerificationCode,
    //         })
    //         sendCode({ emailOrPhoneNumber: getValues('emailOrPhoneNumber') })
    //         return
    //     },
    // })

    const onSubmit: SubmitHandler<IFormInput> = async (data) => {
        setParamsFn({
            emailOrPhoneNumber: data.emailOrPhoneNumber,
        })

        sendCode({ emailOrPhoneNumber: data.emailOrPhoneNumber })
    }

    const validateInput = (value: string) => {
        if (!value) return translateAuth('message-email-required')
        if (emailRegex.test(value) || phoneNumberRegex.test(value)) return true
        return translateAuth('message-email-valid')
    }

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className={cn(
                'flex h-full flex-col items-start justify-around',
                className
            )}
        >
            <Image
                src={mainAuth}
                alt=""
                width={150}
                height={150}
                className="m-auto"
            />
            <span className="mt-4 text-3xl font-bold">
                {t('Let’s-Get-Started')}
            </span>
            <span className="mt-4 text-lg font-normal text-grayscale-700">
                {t('Enter-your-email-or-phone-number-to-get-started')}
            </span>
            <div className="mt-8 flex w-full flex-col">
                <InputWithActionButton
                    placeholder={t(
                        'Enter-your-email-or-phone-number-to-get-started'
                    )}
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
                        {errors.emailOrPhoneNumber.message}
                    </span>
                )}
            </div>
            <Button
                onClick={handleSubmit(onSubmit)}
                loading={sendingCode}
                disabled={sendingCode}
                type="button"
                className="float-right mt-8 h-12 w-full rounded-[0.75rem] bg-primary-600 px-3 py-5 text-base font-semibold text-[#fff] lg:h-fit lg:px-7 lg:py-4 lg:text-lg"
            >
                {t('sign-in')}
            </Button>

            <span className="my-5 flex w-full flex-row items-center justify-center text-lg text-grayscale-700">
                <span className="">{t('Don’t-have-an-account?')}</span>
                <Button
                    onClick={() =>
                        setParamsFn({
                            formType: FormType.signup,
                            type: TypeOfAction.SIGNUP,
                        })
                    }
                    type="button"
                    variant="ghost"
                    className="p-1 font-bold text-primary-600 underline"
                >
                    {t('sign-up')}
                </Button>
            </span>
        </form>
    )
}
export default GetNumberOrEmailForm
