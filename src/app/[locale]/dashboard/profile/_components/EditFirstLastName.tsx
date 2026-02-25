'use client'
import { InputWithActionButton } from '@/components/form/inputWithActionButton'
import { Button } from '@/components/ui/button'
import useResponsive from '@/lib/useResponsive'
import {
    default as useUser,
    default as useUserData,
} from '@/queries/user/useUserData'

import { useTranslations } from 'next-intl'
import { useEffect, type FC } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'

interface EditFirstLastNameProps {
    handleClose?: () => void
}
interface IFormInput {
    firstName: string
    lastName: string
}

const EditFirstLastName: FC<EditFirstLastNameProps> = ({ handleClose }) => {
    const t = useTranslations()
    const { isDesktop } = useResponsive()
    const { updateUserData, user: userData } = useUserData()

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
            className="z-20 flex w-full max-w-md flex-col gap-6 max-md:h-full"
        >
            {isDesktop && (
                <div>
                    <p className="text-lg font-semibold text-grayscale-950">
                        {t('edit-full-name')}
                    </p>
                    <p className="text-sm font-medium text-grayscale-700">
                        {t('edit-description')}
                    </p>
                </div>
            )}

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
            <Button
                type="submit"
                variant="default"
                className="w-full rounded-xl max-md:mt-auto"
            >
                {t('save')}
            </Button>
        </form>
    )
}
export default EditFirstLastName
