'use client'
import { useEffect, type FC } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'

import { InputWithActionButton } from '@/components/form/inputWithActionButton'
import { Button } from '@/components/ui/button'
import useQueryParams from '@/hooks/useQueryParams'
import { cn } from '@/lib/utils'
import { checkUser } from '@/queries/auth'
import { useMutation } from '@tanstack/react-query'
import { FormType } from '.'
import { useUserData } from '@/queries/user/getUserData'
import { phoneNumberRegex } from '@/lib/regex'
import { CallCalling } from 'iconsax-react'

interface GetPhoneNumberFormProps {
    className?: string
}

interface IFormInput {
    PhoneNumber: string
}

const GetPhoneNumberForm: FC<GetPhoneNumberFormProps> = ({ className }) => {
    const { userData } = useUserData()
    const {
        register,
        getValues,
        handleSubmit,
        setValue,
        formState: { errors },
        setError,
    } = useForm<IFormInput>()
    const { setParam } = useQueryParams()

    useEffect(() => {
        if (userData && userData.phone) {
            setValue('PhoneNumber', userData.phone)
        }
    }, [userData])

    const { data, error, isSuccess, isPending, mutate } = useMutation({
        mutationFn: ({
            emailOrPhoneNumber,
        }: {
            emailOrPhoneNumber: string
        }) => {
            return checkUser({ emailOrPhoneNumber })
        },
    })

    const onSubmit: SubmitHandler<IFormInput> = async (data) => {
        mutate({ emailOrPhoneNumber: data.PhoneNumber })
    }

    useEffect(() => {
        if (isSuccess && data?.success) {
            data?.result?.available === false
                ? setParam([
                      { name: 'form', value: FormType.captchaCode },
                      {
                          name: 'PhoneNumber',
                          value: getValues('PhoneNumber'),
                      },
                  ])
                : setError('PhoneNumber', {
                      message: 'this number already used!',
                  })
        }

        if (data?.snackbar?.message)
            setError('PhoneNumber', { message: data?.snackbar?.message })
    }, [isSuccess, data, error, isPending])

    const validateInput = (value: string) => {
        if (!value) return 'Email or phone is required'
        if (phoneNumberRegex.test(value)) return true
        return 'Please enter a valid phone number.'
    }

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className={cn('flex flex-col gap-6 md:max-w-md', className)}
        >
            <div>
                <p className="text-lg font-semibold text-grayscale-950">
                    Edit Phone Number
                </p>
                <p className="text-sm font-medium text-grayscale-700">
                    This blog post has been published. Team members will be able
                    to edit this post and republish changes.
                </p>
            </div>
            <div className="flex w-full flex-col">
                <InputWithActionButton
                    className="w-full"
                    placeholder="Phone number"
                    label="Phone number"
                    autoFocus
                    {...register('PhoneNumber', {
                        validate: validateInput,
                    })}
                    icon={<CallCalling size={20} variant="Outline" />}
                />
                {errors.PhoneNumber && (
                    <span className="text-red-500">
                        {errors.PhoneNumber.message}
                    </span>
                )}
            </div>
            <div>
                <Button
                    disabled={isPending}
                    type="submit"
                    variant="default"
                    className="rounded-xl"
                >
                    Get the code
                </Button>
            </div>
        </form>
    )
}
export default GetPhoneNumberForm
