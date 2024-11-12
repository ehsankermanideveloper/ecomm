'use client'
import { InputWithActionButton } from '@/components/form/inputWithActionButton'
import { Button } from '@/components/ui/button'
import { useUserData } from '@/queries/user/getUserData'
import { useEffect, type FC } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'

interface EditIdNumberProps {
    handleClose?: () => void
}
interface IFormInput {
    idNumber: string
}

const EditIdNumber: FC<EditIdNumberProps> = ({ handleClose }) => {
    const { updateUserData, refetchUserData, userData } = useUserData()
    const {
        register,
        handleSubmit,
        watch,
        setValue,
        formState: { errors },
    } = useForm<IFormInput>({
        defaultValues: {
            idNumber: userData?.idNumber || '',
        },
    })

    useEffect(() => {
        if (userData && userData.idNumber) {
            setValue('idNumber', userData.idNumber)
        }
    }, [userData])

    const onSubmit: SubmitHandler<IFormInput> = async (data) => {
        updateUserData(data)
        handleClose?.()
    }

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-6 md:min-w-[31.25rem]"
        >
            <InputWithActionButton
                {...register('idNumber', {
                    required: 'Last Name is required',
                })}
                placeholder="ID Number"
                label="ID Number"
                error={errors?.idNumber?.message}
            />
            <Button
                disabled={watch('idNumber') === userData?.idNumber}
                type="submit"
                variant="default"
                className="rounded-xl"
            >
                Verify ID Number
            </Button>
        </form>
    )
}
export default EditIdNumber
