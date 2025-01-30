'use client'
import { InputPassword } from '@/components/form/InputPassword'
import { Button } from '@/components/ui/button'
import { Link } from '@/navigation'
import useUserData from '@/queries/user/useUserData'
import { changePasswordAPI } from '@/queries/user/getUserData'

import { useMutation } from '@tanstack/react-query'
import { CloseCircle, TickCircle } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { useParams, useRouter } from 'next/navigation'
import { FC, useEffect } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import { toast } from 'react-toastify'

interface ChangePasswordFormProps {
    handleClose: () => void
}

interface IFormInput {
    password: string
    newPassword: string
    confirmPassword: string
}

const ChangePasswordForm: FC<ChangePasswordFormProps> = ({ handleClose }) => {
    const t = useTranslations()
    const { locale } = useParams()
    const {
        register,
        handleSubmit,
        setError,
        formState: { errors },
        watch,
    } = useForm<IFormInput>()
    const router = useRouter()
    const { refetch: refetchUserData } = useUserData()

    const { data, isError, isSuccess, error, mutate, isPending } = useMutation({
        mutationFn: changePasswordAPI,
        onSuccess: (data) => {
            if (data?.success) toast.success(data?.snackbar?.message)
            else toast.error(data?.snackbar?.message)
        },
        onError: (error) => {
            toast.error('Something went wrong!')
        },
    })

    const onSubmit: SubmitHandler<IFormInput> = (data) => {
        mutate({
            password: data.password,
            newPassword: data.newPassword,
        })
    }

    useEffect(() => {
        if (isSuccess && data?.success) {
            refetchUserData()
            handleClose()
            router.push(`/${locale}/dashboard/profile`)
        } else {
            setError('password', {
                message: data?.snackbar?.message,
            })
        }
    }, [isSuccess, isError, data, error, router])

    const newPassword = watch('newPassword')

    const passwordLengthValid =
        newPassword?.length >= 8 && newPassword?.length <= 100
    const passwordUpperLowerValid =
        /[A-Z]/.test(newPassword) && /[a-z]/.test(newPassword)
    const passwordNumberSpecialValid =
        /[0-9]/.test(newPassword) || /[^A-Za-z0-9]/.test(newPassword)

    const requiredSign = <span className="text-error-500">*</span>
    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col items-start justify-center gap-4 md:max-w-md"
        >
            <div>
                <p className="text-lg font-semibold text-grayscale-950">
                    {t('password-change')} {requiredSign}
                </p>
                <p className="text-sm font-medium text-grayscale-700">
                    {t('edit-description')}
                </p>
            </div>

            <InputPassword
                autoFocus
                placeholder={t('password-current')}
                label={
                    <>
                        {t('password-current')} {requiredSign}
                    </>
                }
                {...register('password', {
                    required: t('auth.password-required'),
                })}
                error={errors?.password?.message}
            />

            <Link
                // @ts-expect-error
                href={'/auth?form=getUserNameForgetPassword'}
            >
                <span className="text-base font-medium text-[#3570DB]">
                    {t('password-forget')}
                </span>
            </Link>

            {/* <p className="mt-5 text-lg font-medium text-grayscale-950">
                {t('password-new')}
            </p> */}

            <InputPassword
                autoFocus
                placeholder={t('password-placeholder')}
                label={t('password-create')}
                {...register('newPassword', {
                    required: t('auth.password-required'),
                    validate: {
                        length: (value) =>
                            (value.length >= 8 && value.length <= 100) ||
                            t('auth.password-character'),
                        upperLower: (value) =>
                            (/[A-Z]/.test(value) && /[a-z]/.test(value)) ||
                            t('auth.password-include'),
                        numberSpecial: (value) =>
                            /[0-9]/.test(value) ||
                            /[^A-Za-z0-9]/.test(value) ||
                            t('auth.password-special'),
                    },
                })}
            />
            <section>
                <span
                    className={`flex flex-row gap-1 text-sm font-normal ${passwordLengthValid ? 'text-[#20BF86]' : 'text-[#3E5D66]'}`}
                >
                    {passwordLengthValid ? (
                        <TickCircle
                            variant="Bold"
                            className="w-4 overflow-hidden rounded-full text-[#20BF86]"
                            size="1rem"
                        />
                    ) : (
                        <CloseCircle
                            variant="Bold"
                            className="w-4 overflow-hidden rounded-full text-[#DF5D54]"
                            size="1rem"
                        />
                    )}
                    8-100 {t('characters')}
                </span>
                <span
                    className={`flex flex-row gap-1 text-sm font-normal ${passwordUpperLowerValid ? 'text-[#20BF86]' : 'text-[#3E5D66]'}`}
                >
                    {passwordUpperLowerValid ? (
                        <TickCircle
                            variant="Bold"
                            className="w-4 overflow-hidden rounded-full text-[#20BF86]"
                            size="1rem"
                        />
                    ) : (
                        <CloseCircle
                            variant="Bold"
                            className="w-4 overflow-hidden rounded-full text-[#DF5D54]"
                            size="1rem"
                        />
                    )}
                    {t('letter-upper-lower')}
                </span>
                <span
                    className={`flex flex-row gap-1 text-sm font-normal ${passwordNumberSpecialValid ? 'text-[#20BF86]' : 'text-[#3E5D66]'}`}
                >
                    {passwordNumberSpecialValid ? (
                        <TickCircle
                            variant="Bold"
                            className="w-4 overflow-hidden rounded-full text-[#20BF86]"
                            size="1rem"
                        />
                    ) : (
                        <CloseCircle
                            variant="Bold"
                            className="w-4 overflow-hidden rounded-full text-[#DF5D54]"
                            size="1rem"
                        />
                    )}
                    {t('character-special')}
                </span>
            </section>

            <InputPassword
                placeholder={t('password-placeholder')}
                label={t('password-repeat')}
                {...register('confirmPassword', {
                    required: t('auth.password-required'),
                    validate: (value) =>
                        value === watch('newPassword') ||
                        t('auth.password-match'),
                })}
            />
            {errors.newPassword && (
                <span className="text-red-500">
                    {errors.newPassword.message}
                </span>
            )}
            {errors.confirmPassword && (
                <span className="text-red-500">
                    {errors.confirmPassword.message}
                </span>
            )}
            <div>
                <Button
                    type="submit"
                    variant="default"
                    className="w-full rounded-xl"
                >
                    {t('password-change')}
                </Button>
            </div>
        </form>
    )
}
export default ChangePasswordForm
