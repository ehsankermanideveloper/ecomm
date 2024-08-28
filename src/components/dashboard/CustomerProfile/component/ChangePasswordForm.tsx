import { InputWithActionButton } from '@/components/form/inputWithActionButton'
import { Button } from '@/components/ui/button'
import { Link } from '@/navigation'
import { changePasswordAPI, useUserData } from '@/queries/user/getuserData'
import { useMutation } from '@tanstack/react-query'
import { CloseCircle, Eye, TickCircle } from 'iconsax-react'
import { useRouter } from '@/navigation'
import { FC, useEffect } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'

interface ChangePasswordFormProps {
    handleClose: () => void
}

interface IFormInput {
    password: string
    newPassword: string
    confirmPassword: string
}

const ChangePasswordForm: FC<ChangePasswordFormProps> = ({ handleClose }) => {
    const {
        register,
        handleSubmit,
        setError,
        formState: { errors },
        watch,
    } = useForm<IFormInput>()
    const router = useRouter()
    const { refetchUserData } = useUserData()

    const { data, isError, isSuccess, error, mutate, isPending } = useMutation({
        mutationFn: changePasswordAPI,
    })

    const onSubmit: SubmitHandler<IFormInput> = (data) => {
        mutate({
            password: data.password,
            newPassword: data.newPassword,
        })
    }

    useEffect(() => {
        console.log({ error, data })

        if (isSuccess && data?.success) {
            refetchUserData()
            handleClose()
            router.push('/dashboard/profile')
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

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col items-start justify-center gap-4 md:min-w-[500px]"
        >
            <InputWithActionButton
                autoFocus
                placeholder="Enter your password"
                type="password"
                button={<Eye className="cursor-pointer" />}
                label="Create a new Password"
                {...register('password', {
                    required: 'Password is required',
                })}
                error={errors?.password?.message}
            />
            <Link href={'/auth?form=getUserNameForgetPassword'}>
                <span className="text-base font-medium text-[#3570DB]">
                    Change Password
                </span>
            </Link>

            <InputWithActionButton
                autoFocus
                placeholder="Enter your new Password"
                type="password"
                button={<Eye className="cursor-pointer" />}
                label="Create a new Password"
                {...register('newPassword', {
                    required: 'new Password is required',
                    validate: {
                        length: (value) =>
                            (value.length >= 8 && value.length <= 100) ||
                            'Password must be 8-100 characters',
                        upperLower: (value) =>
                            (/[A-Z]/.test(value) && /[a-z]/.test(value)) ||
                            'Password must include both upper and lowercase letters',
                        numberSpecial: (value) =>
                            /[0-9]/.test(value) ||
                            /[^A-Za-z0-9]/.test(value) ||
                            'Password must include at least one number or special character',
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
                            size={16}
                        />
                    ) : (
                        <CloseCircle
                            variant="Bold"
                            className="w-4 overflow-hidden rounded-full text-[#DF5D54]"
                            size={16}
                        />
                    )}
                    8-100 characters
                </span>
                <span
                    className={`flex flex-row gap-1 text-sm font-normal ${passwordUpperLowerValid ? 'text-[#20BF86]' : 'text-[#3E5D66]'}`}
                >
                    {passwordUpperLowerValid ? (
                        <TickCircle
                            variant="Bold"
                            className="w-4 overflow-hidden rounded-full text-[#20BF86]"
                            size={16}
                        />
                    ) : (
                        <CloseCircle
                            variant="Bold"
                            className="w-4 overflow-hidden rounded-full text-[#DF5D54]"
                            size={16}
                        />
                    )}
                    Upper & lowercase letters
                </span>
                <span
                    className={`flex flex-row gap-1 text-sm font-normal ${passwordNumberSpecialValid ? 'text-[#20BF86]' : 'text-[#3E5D66]'}`}
                >
                    {passwordNumberSpecialValid ? (
                        <TickCircle
                            variant="Bold"
                            className="w-4 overflow-hidden rounded-full text-[#20BF86]"
                            size={16}
                        />
                    ) : (
                        <CloseCircle
                            variant="Bold"
                            className="w-4 overflow-hidden rounded-full text-[#DF5D54]"
                            size={16}
                        />
                    )}
                    At least one number or special character
                </span>
            </section>

            <InputWithActionButton
                placeholder="Enter your new password"
                type="password"
                button={<Eye className="cursor-pointer" />}
                label="Repeat the new Password"
                {...register('confirmPassword', {
                    required: 'Please confirm your password',
                    validate: (value) =>
                        value === watch('newPassword') ||
                        'Passwords do not match',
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
                Change Password
            </Button>
        </form>
    )
}
export default ChangePasswordForm
