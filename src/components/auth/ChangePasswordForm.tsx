import { CloseCircle, Eye, TickCircle } from 'iconsax-react'
import { useEffect, type FC } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import { FormType } from '.'
import { InputWithActionButton } from '../form/InputWithActionButton'
import { Button } from '../ui/button'
import useQueryParams from '@/hooks/useQueryParama'
import { useMutation } from '@tanstack/react-query'
import { changePassword } from '@/queries/auth'

interface ChangePasswordFormProps {}
interface IFormInput {
    password: string
}

const ChangePasswordForm: FC<ChangePasswordFormProps> = ({}) => {
    const { register, handleSubmit } = useForm<IFormInput>()
    const { param, setParam } = useQueryParams()

    const token = param('token')

    const { data, isError, isSuccess, mutate, isPending } = useMutation({
        mutationFn: changePassword,
    })

    const onSubmit: SubmitHandler<IFormInput> = (data) => {
        mutate({
            password: data.password,
            token,
        })
    }
    useEffect(() => {
        if (isSuccess) setParam([{ name: 'form', value: FormType.getUserName }])

        console.log(data)
    }, [isSuccess, data, isError])
    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col items-start justify-center gap-4"
        >
            <span className="text-3xl font-bold">Change Password</span>

            <InputWithActionButton
                placeholder="Enter your password"
                type="password"
                button={<Eye className="cursor-pointer" />}
                label="Create a new Password"
                {...register('password')}
            />
            <section>
                <span className="flex flex-row gap-1 text-sm font-normal text-[#3E5D66]">
                    <CloseCircle
                        variant="Bold"
                        className="w-4 overflow-hidden rounded-full text-[#DF5D54]"
                        size={16}
                    />
                    8-100 characters
                </span>
                <span className="flex flex-row gap-1 text-sm font-normal text-[#3E5D66]">
                    <CloseCircle
                        variant="Bold"
                        className="w-4 overflow-hidden rounded-full text-[#DF5D54]"
                        size={16}
                    />
                    Upper & lowercase letters
                </span>
                <span className="flex flex-row gap-1 text-sm font-normal text-[#3E5D66]">
                    <TickCircle
                        variant="Bold"
                        className="w-4 overflow-hidden rounded-full text-[#20BF86]"
                        size={16}
                    />
                    At least one number or special character
                </span>
            </section>

            <InputWithActionButton
                placeholder="Enter your password"
                type="password"
                button={<Eye className="cursor-pointer" />}
                label="Repeat the new Password"
                {...register('password')}
            />
            <Button
                disabled={isPending}
                type="submit"
                className="float-right h-12 w-full rounded-[12px] bg-[#3570DB] px-3 py-5 text-base font-semibold text-[#fff] lg:h-fit lg:px-7 lg:py-4 lg:text-lg"
            >
                Change Password
            </Button>
            <span
                className="mx-auto cursor-pointer text-[#3570DB]"
                onClick={() =>
                    setParam([
                        {
                            name: 'form',
                            value: FormType.getVerificationCode,
                        },
                    ])
                }
            >
                Sign in with OTP Code
            </span>
        </form>
    )
}
export default ChangePasswordForm
