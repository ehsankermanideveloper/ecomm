'use client'
import { InputWithActionButton } from '@/components/form/inputWithActionButton'
import { Button } from '@/components/ui/button'
import { useUserData } from '@/queries/user/getUserData'
import useUser from '@/queries/auth/useUserData'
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
    const { updateUserData, userData } = useUserData()
    const { refetch } = useUser()

    const {
        register,
        handleSubmit,
        setValue,
        formState: { errors },
    } = useForm<IFormInput>({
        defaultValues: {
            firstName: userData?.firstName ?? '',
            lastName: userData?.lastName ?? '',
        },
    })

    useEffect(() => {
        if (userData) {
            setValue('firstName', userData.firstName ?? '')
            setValue('lastName', userData.lastName ?? '')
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
            className="flex w-[28rem] flex-col gap-6"
        >
            <div>
                <p className="text-lg font-semibold text-grayscale-950">
                    Edit Full Name
                </p>
                <p className="text-sm font-medium text-grayscale-700">
                    This blog post has been published. Team members will be able
                    to edit this post and republish changes.
                </p>
            </div>
            <InputWithActionButton
                placeholder="First Name"
                label="First Name"
                {...register('firstName', {
                    required: 'Firs Name is required',
                })}
                error={errors?.firstName?.message}
            />

            <InputWithActionButton
                {...register('lastName', {
                    required: 'Last Name is required',
                })}
                placeholder="Last Name"
                label="Last Name"
                error={errors?.lastName?.message}
            />
            <div className="w-full">
                <Button type="submit" variant="default" className="rounded-xl">
                    save
                </Button>
            </div>
        </form>
    )
}
export default EditFirstLastName
