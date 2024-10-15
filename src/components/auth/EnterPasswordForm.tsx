import useQueryParams from '@/hooks/useQueryParams'
import { loginByPassword } from '@/queries/auth'
import { login } from '@/redux/auth/authSlice'
import { useAppDispatch } from '@/redux/store'
import { useMutation } from '@tanstack/react-query'
import { Edit, Eye } from 'iconsax-react'

import { useEffect, type FC } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import { FormType } from '.'
import { InputWithActionButton } from '../form/inputWithActionButton'
import { Button } from '../ui/button'
import { useRouter } from '@/navigation'
import { useUserData } from '@/queries/user/getUserData'

interface EnterPasswordFormProps {}
interface IFormInput {
    password: string
}
const EnterPasswordForm: FC<EnterPasswordFormProps> = () => {
    const {  refetchUserData } = useUserData()
    const {
        register,
        handleSubmit,
        setError,
        formState: { errors },
    } = useForm<IFormInput>()
    const { param, setParam } = useQueryParams()
    const dispatch = useAppDispatch()
    const router = useRouter()
    const backUrl = param('backUrl')

    const { data, isError, isSuccess, mutate, isPending, error } = useMutation({
        mutationFn: loginByPassword,
    })

    const onSubmit: SubmitHandler<IFormInput> = (data) =>
        mutate({
            emailOrPhoneNumber: param('emailOrPhoneNumber'),
            password: data.password,
        })

    useEffect(() => {
        if (isSuccess && data?.result?.token) {
            dispatch(login(data?.result?.token)).then(() => {
                router.push(backUrl ?? '/')
                refetchUserData()
            })
        }
        if (isError && error?.message) {
            setError('password', {
                type: 'pattern',
                message: error.message,
            })
        }
    }, [data, isError, isSuccess, error])

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col items-start justify-center gap-4"
        >
            <span className="text-3xl font-bold">Enter your Password</span>
            <span
                className="flex cursor-pointer flex-row justify-start gap-1 text-primary-600 underline"
                onClick={() =>
                    setParam([{ name: 'form', value: FormType.getUserName }])
                }
            >
                <Edit size="1.5rem" variant="Outline" />
                Change email or phone number
            </span>

            <div className="flex w-full flex-col">
                <InputWithActionButton
                    autoFocus
                    placeholder="Enter your password"
                    type="password"
                    button={<Eye className="cursor-pointer" />}
                    label="Password"
                    {...register('password', {
                        required: 'Password is required',
                    })}
                />
                {errors.password && (
                    <span className="text-red-500">
                        {errors.password.message}
                    </span>
                )}
            </div>
            <span
                className="cursor-pointer text-[#3570DB]"
                onClick={() =>
                    setParam([
                        {
                            name: 'form',
                            value: FormType.getUserNameForgetPassword,
                        },
                    ])
                }
            >
                Forget password?
            </span>
            <Button
                disabled={isPending}
                type="submit"
                className="float-right h-12 w-full rounded-[0.75rem] bg-primary-600 px-3 py-5 text-base font-semibold text-[#fff] lg:h-fit lg:px-7 lg:py-4 lg:text-lg"
            >
                Sign
            </Button>
            <span
                className="mx-auto cursor-pointer text-[#3570DB]"
                onClick={() =>
                    setParam([
                        { name: 'form', value: FormType.captchaCode },
                        { name: 'type', value: 'SIGNIN' },
                    ])
                }
            >
                Sign in with OTP Code
            </span>
        </form>
    )
}
export default EnterPasswordForm
