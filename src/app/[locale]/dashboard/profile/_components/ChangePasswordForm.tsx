'use client'

import { InputWithActionButton } from '@/components/form/inputWithActionButton'
import { Button } from '@/components/ui/button'
import { Link, useRouter } from '@/navigation'
import { changePasswordAPI } from '@/queries/user/getUserData'
import useUserData from '@/queries/user/useUserData'
import useShowModal from '@/components/ShowModalWithRedux/useShowModal'
import { useMutation } from '@tanstack/react-query'
import { CloseCircle, Eye, TickCircle } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { FC, useEffect } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import { getSession } from '@/utils/session'

interface ChangePasswordFormProps {
    handleClose: () => void
}

interface IFormInput {
    currentPassword: string
    newPassword: string
    confirmPassword: string
}

const emptyFormValues: IFormInput = {
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
}

const enablePasswordInput = (
    e: React.MouseEvent<HTMLInputElement> | React.KeyboardEvent<HTMLInputElement>
) => {
    e.currentTarget.readOnly = false
}

const changeTypeInput = (e: React.MouseEvent<SVGElement>) => {
    e.preventDefault()
    const input = e.currentTarget.previousElementSibling as HTMLInputElement
    if (input) {
        input.type = input.type === 'password' ? 'text' : 'password'
    }
}

const ChangePasswordForm: FC<ChangePasswordFormProps> = ({ handleClose }) => {
    const t = useTranslations()
    const {
        register,
        handleSubmit,
        setError,
        reset,
        formState: { errors },
        watch,
    } = useForm<IFormInput>({ defaultValues: emptyFormValues })

    useEffect(() => {
        reset(emptyFormValues)
    }, [reset])

    const router = useRouter()
    const { refetch: refetchUserData, userData } = useUserData()
    const { setModal } = useShowModal()
    const { refreshToken } = getSession()

    const { data, isError, isSuccess, error, mutate } = useMutation({
        mutationFn: changePasswordAPI,
        onSuccess: (data) => {
            toast[data?.success ? 'success' : 'error'](data?.snackbar?.message)
        },
    })

    const onSubmit: SubmitHandler<IFormInput> = (formData) => {
        if (refreshToken) {
            mutate({
                password: formData.currentPassword,
                newPassword: formData.newPassword,
                refreshToken,
            })
        }
    }

    useEffect(() => {
        if (isSuccess && data?.success) {
            refetchUserData()
            handleClose()
            router.push(`/dashboard/profile`)
        } else if (isSuccess && data && !data.success) {
            setError('currentPassword', {
                message: data?.snackbar?.message,
            })
        }
    }, [isSuccess, isError, data, error, router, refetchUserData, handleClose])

    const newPassword = watch('newPassword')

    const passwordLengthValid =
        newPassword?.length >= 8 && newPassword?.length <= 100
    const passwordUpperLowerValid =
        /[A-Z]/.test(newPassword) && /[a-z]/.test(newPassword)
    const passwordNumberSpecialValid =
        /[0-9]/.test(newPassword) || /[^A-Za-z0-9]/.test(newPassword)

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            autoComplete="off"
            className="flex h-full w-full flex-col items-start justify-start gap-4 md:max-w-md"
        >
            <div>
                <p className="text-lg font-semibold text-grayscale-950">
                    {t('password-change')}
                </p>
                <p className="text-sm font-medium text-grayscale-700">
                    {t('edit-description')}
                </p>
            </div>

            <InputWithActionButton
                required
                readOnly
                type="password"
                autoComplete="off"
                id="profile-change-password-current"
                placeholder={t('password-current')}
                onMouseDown={enablePasswordInput}
                onKeyDown={enablePasswordInput}
                button={
                    <Eye
                        onClick={changeTypeInput}
                        className="mx-2 cursor-pointer text-grayscale-950"
                    />
                }
                label={t('password-current')}
                {...register('currentPassword', {
                    required: t('password-required'),
                })}
                error={errors?.currentPassword?.message}
            />

            <Link
                href={{
                    pathname: '/dashboard/profile',
                    query: {
                        formType: 'getUserNameForgetPassword',
                        type: 'FORGOTPASSWORD',
                        emailOrPhoneNumber: userData?.phone,
                        typeOfUserName: 'PHONE',
                        ttl: 120,
                    },
                }}
                onClick={() => {
                    setModal('auth')
                }}
            >
                <span className="text-base font-medium text-primary-600">
                    {t('password-forget')}
                </span>
            </Link>

            <InputWithActionButton
                required
                type="password"
                autoComplete="new-password"
                id="profile-change-password-new"
                placeholder={t('password-placeholder')}
                button={
                    <Eye
                        onClick={changeTypeInput}
                        className="mx-2 cursor-pointer text-grayscale-950"
                    />
                }
                label={t('password-create')}
                {...register('newPassword', {
                    required: t('password-required'),
                    validate: {
                        length: (value) =>
                            (value.length >= 8 && value.length <= 100) ||
                            t('password-character'),
                        upperLower: (value) =>
                            (/[A-Z]/.test(value) && /[a-z]/.test(value)) ||
                            t('password-include'),
                        numberSpecial: (value) =>
                            /[0-9]/.test(value) ||
                            /[^A-Za-z0-9]/.test(value) ||
                            t('password-special'),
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
                    8-100 {t('characters')}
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
                    {t('letter-upper-lower')}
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
                    {t('character-special')}
                </span>
            </section>

            <InputWithActionButton
                required
                type="password"
                autoComplete="new-password"
                id="profile-change-password-confirm"
                placeholder={t('password-placeholder')}
                button={
                    <Eye
                        onClick={changeTypeInput}
                        className="mx-2 cursor-pointer text-grayscale-950"
                    />
                }
                label={t('password-repeat')}
                {...register('confirmPassword', {
                    required: t('password-required'),
                    validate: (value) =>
                        value === watch('newPassword') || t('password-match'),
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
