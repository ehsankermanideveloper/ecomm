import useQueryParams from '@/hooks/useQueryParams'
import { changePassword } from '@/queries/auth'
import { useMutation } from '@tanstack/react-query'
import { CloseCircle, Eye, TickCircle } from 'iconsax-react'
import { jwtDecode } from 'jwt-decode'
import { useRouter } from 'next/navigation'
import { FC, useEffect, useState } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import { FormType } from '.'
import { InputWithActionButton } from '../form/inputWithActionButton'
import { Button } from '../ui/button'

interface ChangePasswordFormProps {}

interface IFormInput {
    password: string
    confirmPassword: string
}

const ChangePasswordForm: FC<ChangePasswordFormProps> = ({}) => {
    const {
        register,
        handleSubmit,
        setError,
        formState: { errors },
        watch,
    } = useForm<IFormInput>()
    const { param, setParam } = useQueryParams()
    const router = useRouter()
    const token = param('token')

    const { data, isError, isSuccess, error, mutate, isPending } = useMutation({
        mutationFn: changePassword,
    })

    const decoded = jwtDecode<{ exp: number }>(token)
    const [timeLeft, setTimeLeft] = useState<number>(
        decoded.exp - Math.floor(Date.now() / 1000)
    )

    useEffect(() => {
        const intervalId = setInterval(() => {
            setTimeLeft(decoded.exp - Math.floor(Date.now() / 1000))
        }, 1000)

        return () => clearInterval(intervalId)
    }, [decoded.exp])

    useEffect(() => {
        if (timeLeft <= 0) {
            alert('Your time has expired.')
            setParam([{ name: 'form', value: FormType.captchaCode }])
        }
    }, [timeLeft, router])

    const onSubmit: SubmitHandler<IFormInput> = (data) => {
        mutate({
            password: data.password,
            token,
        })
    }

    useEffect(() => {
        if (isSuccess) {
            setParam([{ name: 'form', value: FormType.getUserName }])
        }
        if (isError && error?.message) {
            setError('password', { message: error.message })
        }
    }, [isSuccess, isError, data, error, setParam, router])

    const password = watch('password')

    const passwordLengthValid = password?.length >= 8 && password?.length <= 100
    const passwordUpperLowerValid =
        /[A-Z]/.test(password) && /[a-z]/.test(password)
    const passwordNumberSpecialValid =
        /[0-9]/.test(password) || /[^A-Za-z0-9]/.test(password)

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col items-start justify-center gap-4"
        >
            <span className="text-3xl font-bold">Change Password</span>

            <div className="text-red-500">
                Time left: {Math.floor(timeLeft / 60)}:
                {timeLeft % 60 < 10 ? `0${timeLeft % 60}` : timeLeft % 60}{' '}
                minutes
            </div>

            <InputWithActionButton
                autoFocus
                placeholder="Enter your password"
                type="password"
                button={<Eye className="cursor-pointer" />}
                label="Create a new Password"
                {...register('password', {
                    required: 'Password is required',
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
                            size="1rem"
                        />
                    ) : (
                        <CloseCircle
                            variant="Bold"
                            className="w-4 overflow-hidden rounded-full text-[#DF5D54]"
                            size="1rem"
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
                            size="1rem"
                        />
                    ) : (
                        <CloseCircle
                            variant="Bold"
                            className="w-4 overflow-hidden rounded-full text-[#DF5D54]"
                            size="1rem"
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
                            size="1rem"
                        />
                    ) : (
                        <CloseCircle
                            variant="Bold"
                            className="w-4 overflow-hidden rounded-full text-[#DF5D54]"
                            size="1rem"
                        />
                    )}
                    At least one number or special character
                </span>
            </section>

            <InputWithActionButton
                placeholder="Repeat your password"
                type="password"
                button={<Eye className="cursor-pointer" />}
                label="Repeat the new Password"
                {...register('confirmPassword', {
                    required: 'Please confirm your password',
                    validate: (value) =>
                        value === watch('password') || 'Passwords do not match',
                })}
            />
            {errors.password && (
                <span className="text-red-500">{errors.password.message}</span>
            )}
            {errors.confirmPassword && (
                <span className="text-red-500">
                    {errors.confirmPassword.message}
                </span>
            )}
            <Button
                disabled={isPending}
                type="submit"
                className="float-right h-12 w-full rounded-[0.75rem] bg-primary-600 px-3 py-5 text-base font-semibold text-[#fff] lg:h-fit lg:px-7 lg:py-4 lg:text-lg"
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
