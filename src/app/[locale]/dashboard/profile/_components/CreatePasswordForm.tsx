'use client'
import { InputPassword } from '@/components/form/InputPassword'
import { Button } from '@/components/ui/button'
import useUserData from '@/queries/user/useUserData'
import { createPasswordAPI } from '@/queries/user/getUserData'

import { useMutation } from '@tanstack/react-query'
import { CloseCircle, TickCircle } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { useParams, useRouter } from 'next/navigation'
import { FC, useEffect, useMemo } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import useShowModal from '@/components/ShowModalWithRedux/useShowModal'

interface CreatePasswordFormProps {
    handleClose: () => void
}

interface IFormInput {
    newPassword: string
    confirmPassword: string
}

const emptyFormValues: IFormInput = {
    newPassword: '',
    confirmPassword: '',
}

const CreatePasswordForm: FC<CreatePasswordFormProps> = ({ handleClose }) => {
    const t = useTranslations()
    const { hideModal } = useShowModal()
    const { locale } = useParams()
    const {
        register,
        handleSubmit,
        formState: { errors },
        watch,
    } = useForm<IFormInput>({
        defaultValues: useMemo(() => ({ ...emptyFormValues }), []),
    })
    const router = useRouter()
    const { refetch: refetchUserData } = useUserData()

    const { data, isError, isSuccess, error, mutate, isPending } = useMutation({
        mutationFn: createPasswordAPI,
        onSuccess: (data) => {
            if (data?.success) {
                hideModal()
                toast.success(data?.snackbar?.message)
            } else toast.error(data?.snackbar?.message)
        },
        onError: (error) => {
            toast.error('Something went wrong!')
        },
    })

    const onSubmit: SubmitHandler<IFormInput> = (data) => {
        mutate({
            password: data.newPassword,
        })
    }

    useEffect(() => {
        if (isSuccess && data?.success) {
            handleClose()
            refetchUserData()
            router.push(`/${locale}/dashboard/profile`)
        }
    }, [isSuccess, data, error, router, refetchUserData, handleClose, locale])

    const newPassword = watch('newPassword') ?? ''

    const passwordLengthValid =
        newPassword.length >= 8 && newPassword.length <= 100
    const passwordUpperLowerValid =
        !!newPassword &&
        /[A-Z]/.test(newPassword) &&
        /[a-z]/.test(newPassword)
    const passwordNumberSpecialValid =
        !!newPassword &&
        (/[0-9]/.test(newPassword) || /[^A-Za-z0-9]/.test(newPassword))

    const requiredSign = <span className="text-error-500">*</span>
    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            autoComplete="off"
            className="flex h-full w-full flex-col items-start justify-start gap-4 md:max-w-md"
        >
            <div>
                <p className="text-lg font-semibold text-grayscale-950">
                    {t('password-create')}
                </p>
                <p className="text-sm font-medium text-grayscale-700">
                    {t('edit-description')}
                </p>
            </div>

            {/* <p className="mt-5 text-lg font-medium text-grayscale-950">
                {t('password-new')}
            </p> */}

            <InputPassword
                disableAutocomplete
                autoFocus
                placeholder={t('password-placeholder')}
                label={
                    <>
                        {t('password-create')}
                        {requiredSign}
                    </>
                }
                {...register('newPassword', {
                    required: t('password-required'),
                    validate: {
                        length: (value) =>
                            !value ||
                            (value.length >= 8 && value.length <= 100) ||
                            t('password-character'),
                        upperLower: (value) =>
                            !value ||
                            (/[A-Z]/.test(value) && /[a-z]/.test(value)) ||
                            t('password-include'),
                        numberSpecial: (value) =>
                            !value ||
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

            <InputPassword
                disableAutocomplete
                placeholder={t('password-placeholder')}
                label={
                    <>
                        {t('password-repeat')}
                        {requiredSign}
                    </>
                }
                {...register('confirmPassword', {
                    required: t('password-required'),
                    validate: (value) =>
                        value === (watch('newPassword') ?? '') ||
                        t('password-match'),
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

            <Button
                type="submit"
                variant="default"
                className="w-full rounded-xl"
            >
                {t('password-create')}
            </Button>
        </form>
    )
}
export default CreatePasswordForm
