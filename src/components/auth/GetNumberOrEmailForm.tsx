'use client'
import { emailRegex, phoneNumberRegex } from '@/lib/regex'
import { cn } from '@/lib/utils'
import { useSendOTP } from '@/queries/auth'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { useEffect, type FC } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import mainAuth from '../../../public/images/auth/mainAuth.svg'
import { InputWithActionButton } from '../form/inputWithActionButton'
import { Button } from '../ui/button'
import { FormType } from './AuthModal'
import useParams, { ParamsEnum } from './hooks/useParams'
import CaptchaCode from './CaptchaCode'
import TitlePage from './components/TitlePage'
import Description from './components/Description'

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
        setValue,
        handleSubmit,
        formState: { errors },
    } = useForm<IFormInput>()

    const { setParamsFn, param } = useParams()
    const needCaptcha = param(ParamsEnum.needCaptcha)
    const emailOrPhoneNumber = param(ParamsEnum.emailOrPhoneNumber)

    useEffect(() => {
        if (emailOrPhoneNumber)
            setValue('emailOrPhoneNumber', emailOrPhoneNumber)
    }, [])

    const {
        data: sendCodeResult,
        isPending: sendingCode,
        mutate: sendCode,
    } = useSendOTP()

    useEffect(() => {
        if (!sendCodeResult?.success && sendCodeResult?.error?.code !== 9014) {
            setError('emailOrPhoneNumber', {
                message: sendCodeResult?.snackbar?.message,
            })
        }
        if (!sendCodeResult?.success && sendCodeResult?.error?.code === 9014) {
            setParamsFn({
                emailOrPhoneNumber: getValues('emailOrPhoneNumber'),
                needCaptcha: true,
            })
        }

        if (
            sendCodeResult?.success === true &&
            sendCodeResult?.result?.hasPassword === false
        ) {
            setParamsFn({
                typeOfUserName: sendCodeResult?.result?.type,
                codeTime: sendCodeResult?.result?.ts ?? '',
                ttl: sendCodeResult?.result?.ttl,
                emailOrPhoneNumber: getValues('emailOrPhoneNumber'),
                formType: FormType.getVerificationCode,
                message: sendCodeResult?.result?.message,
            })
        }
        if (
            sendCodeResult?.success === true &&
            sendCodeResult?.result?.hasPassword === true
        ) {
            setParamsFn({
                typeOfUserName: sendCodeResult?.result?.type,
                emailOrPhoneNumber: getValues('emailOrPhoneNumber'),
                formType: FormType.enterPassword,
                 message: sendCodeResult?.result?.message,
            })
        }
    }, [sendCodeResult])

    const onSubmit: SubmitHandler<IFormInput> = async (data) => {
        sendCode({ emailOrPhoneNumber: data.emailOrPhoneNumber })
    }

    const validateInput = (value: string) => {
        if (!value) return translateAuth('message-email-required')
        if (emailRegex.test(value) || phoneNumberRegex.test(value)) return true
        return translateAuth('message-email-valid')
    }
    if (needCaptcha === 'true')
        return (
            <CaptchaCode
                onSuccess={() =>
                    setParamsFn({
                        formType: FormType.getVerificationCode,
                    })
                }
            />
        )

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className={cn(
                'flex h-full flex-col items-start justify-start gap-3',
                className
            )}
        >
             <Image
                   loading="lazy"
                src={mainAuth}
                alt=""
                width={120}
                height={120}
                className="mx-auto"
            />
            <div>
                <TitlePage title={t('Let’s-Get-Started')} />
                <Description
                    description={t(
                        'Enter-your-email-or-phone-number-to-get-started'
                    )}
                />
            </div>

            <div className="flex w-full flex-col">
                <InputWithActionButton
                    placeholder={'+937xxxxxxxx'}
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
            </div>
            <Button
                loading={sendingCode}
                disabled={sendingCode}
                type="submit"
                className="float-right mt-4 h-10 w-full rounded-[0.75rem] bg-primary-600 px-3 text-base font-semibold text-[#fff] lg:h-fit lg:px-7 lg:text-lg"
            >
                {t('sign-in')}
            </Button>

            <span className="my-5 flex w-full flex-row items-center justify-center text-lg text-grayscale-700">
                <span className="">{t('Don’t-have-an-account?')}</span>
                <Button
                    onClick={() => setParamsFn({ formType: FormType.signup })}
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
