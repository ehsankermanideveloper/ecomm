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
import { emailRegex } from '@/lib/regex'

interface GetPhoneNumberFormProps {
    className?: string
}

interface IFormInput {
    email: string
}

const GetEmailForm: FC<GetPhoneNumberFormProps> = ({ className }) => {
    const { userData } = useUserData()
    const {
        register,
        getValues,
        handleSubmit,
        formState: { errors },
        setError,
        setValue,
    } = useForm<IFormInput>()
    const { setParam } = useQueryParams()

    useEffect(() => {
        if (userData) {
            setValue('email', userData?.email)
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
        mutate({ emailOrPhoneNumber: data.email })
    }

    useEffect(() => {
        if (isSuccess && data.success) {
            data.result.available === false
                ? setParam([
                      { name: 'form', value: FormType.captchaCode },
                      {
                          name: 'email',
                          value: getValues('email'),
                      },
                  ])
                : setError('email', {
                      message: 'this email already used!',
                  })
        }
        if (data?.snackbar?.message)
            setError('email', { message: data?.snackbar?.message })
    }, [isSuccess, data, error, isPending])

    const validateInput = (value: string) => {
        if (!value) return 'Email is required'
        if (emailRegex.test(value)) return true
        return 'Please enter a valid email.'
    }

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className={cn('flex flex-col gap-6 md:min-w-[31.25rem]', className)}
        >
            <div className="flex w-full flex-col">
                <InputWithActionButton
                    className="w-full"
                    placeholder="taet@email.com"
                    label="Email"
                    autoFocus
                    {...register('email', {
                        validate: validateInput,
                    })}
                />
                {errors.email && (
                    <span className="text-red-500">{errors.email.message}</span>
                )}
            </div>
            <Button
                disabled={isPending}
                type="submit"
                variant="default"
                className="w-full rounded-xl"
            >
                Get the code
            </Button>
        </form>
    )
}
export default GetEmailForm
