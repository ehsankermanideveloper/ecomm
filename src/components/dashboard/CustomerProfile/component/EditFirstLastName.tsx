'use client'
import { InputWithActionButton } from '@/components/form/inputWithActionButton'
import { Button } from '@/components/ui/button'
import useUserAuthData from '@/queries/auth/useUserData'
import useUser from '@/queries/auth/useUserData'
import useUserData from '@/queries/user/useUserData'

import { useTranslations } from 'next-intl'
import { useEffect, type FC } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import { toast } from 'react-toastify'

interface EditFirstLastNameProps {
    handleClose?: () => void
}
interface IFormInput {
    firstName: string
    lastName: string
}

const EditFirstLastName: FC<EditFirstLastNameProps> = ({ handleClose }) => {
    const t = useTranslations()
    const { updateUserData, userData } = useUserData()

    const { refetch } = useUser()

    const {
        register,
        handleSubmit,
        setValue,
        formState: { errors },
    } = useForm<IFormInput>({
        defaultValues: {
            firstName: userData?.user?.firstName ?? '',
            lastName: userData?.user?.lastName ?? '',
        },
    })

    useEffect(() => {
        if (userData) {
            setValue('firstName', userData?.user?.firstName ?? '')
            setValue('lastName', userData?.user?.lastName ?? '')
        }
    }, [userData])

    const onSubmit: SubmitHandler<IFormInput> = async (data) => {
        updateUserData(data)
        refetch()
        handleClose?.()
    }

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex w-full max-w-md flex-col gap-6"
        >
            <div>
                <p className="text-lg font-semibold text-grayscale-950">
                    {t('edit-full-name')}
                </p>
                <p className="text-sm font-medium text-grayscale-700">
                    {t('edit-description')}
                </p>
            </div>
            <InputWithActionButton
                placeholder={t('first-name')}
                label={t('first-name')}
                {...register('firstName', {
                    required: t('first-name-required'),
                })}
                error={errors?.firstName?.message}
            />

            <InputWithActionButton
                {...register('lastName', {
                    required: t('last-name-required'),
                })}
                placeholder={t('last-name')}
                label={t('last-name')}
                error={errors?.lastName?.message}
            />
            <div className="w-full">
                <Button type="submit" variant="default" className="rounded-xl">
                    {t('save')}
                </Button>
            </div>
        </form>
    )
}
export default EditFirstLastName
