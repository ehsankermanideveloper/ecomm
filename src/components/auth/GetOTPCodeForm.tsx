'use client'
import useQueryParams from '@/hooks/useQueryParams'
import { typeOfAction, verifyOTP } from '@/queries/auth'
import { login } from '@/redux/auth/authSlice'
import { useAppDispatch } from '@/redux/store'
import { useMutation } from '@tanstack/react-query'
import { Edit } from 'iconsax-react'

import { useEffect, useState, useRef, type FC } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import OtpInput from 'react-otp-input'
import { FormType } from '.'
import { Button } from '../ui/button'
import useLoading from '@/hooks/useLoading'
import { useRouter } from '@/navigation'
import { useUserData } from '@/queries/user/getUserData'

interface GetVerificationCodeFormProps {}

interface IFormInput {
    emailOrPhoneNumber: string
    code: string
    type: typeOfAction
}

const GetVerificationCodeForm: FC<GetVerificationCodeFormProps> = ({}) => {
    const { refetchUserData } = useUserData()
    const { setLoading } = useLoading()
    const dispatch = useAppDispatch()
    const [otp, setOtp] = useState<string | null>()
    const { param, setParam } = useQueryParams()
    const type = param('type')
    const backUrl = param('backUrl')
    const router = useRouter()
    const [timeLeft, setTimeLeft] = useState<number>(120)

    const {
        handleSubmit,
        setValue,
        setError,
        clearErrors,
        formState: { errors },
    } = useForm<IFormInput>()

    const { mutate, isError, isSuccess, data, error, isPending } = useMutation({
        mutationFn: verifyOTP,
    })

    useEffect(() => {
        const timerId = setInterval(() => {
            setTimeLeft((prevTime) => (prevTime > 0 ? prevTime - 1 : 0))
        }, 1000)
        return () => clearInterval(timerId)
    }, [])

    const onSubmit: SubmitHandler<IFormInput> = (data) => {
        mutate({
            code: data.code,
            emailOrPhoneNumber: param('emailOrPhoneNumber'),
            type,
        })
    }

    useEffect(() => {
        setValue('code', otp)
        clearErrors('code')
    }, [otp])

    useEffect(() => {
        if (isSuccess && data?.result?.token && type === typeOfAction.SIGNUP)
            dispatch(login(data?.result?.token)).then(async () => {
                await refetchUserData()
                setParam([{ name: 'form', value: FormType.welcome }])
            })
        else if (
            isSuccess &&
            data?.result?.token &&
            type === typeOfAction.SIGNIN
        )
            dispatch(login(data?.result?.token)).then(async () => {
                await refetchUserData()
                router.refresh()
                router.push(backUrl ?? '/')
            })
        else if (
            isSuccess &&
            data?.result?.token &&
            type === typeOfAction.FORGOTPASSWORD
        ) {
            setParam([
                { name: 'form', value: FormType.changePassword },
                { name: 'token', value: data.result.token },
            ])
        } else if (isError && error.message) {
            setError('code', { message: error.message, type: 'manual' })
        }

        setLoading(isPending)
    }, [isSuccess, isError, data, isPending])

    const formatTime = (time: number) => {
        const minutes = Math.floor(time / 60)
        const seconds = time % 60
        return `${minutes}:${seconds < 10 ? `0${seconds}` : seconds}`
    }

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col items-start justify-center gap-4"
        >
            <span className="text-3xl font-bold">Enter verification code</span>
            <span className="text-lg font-normal text-[#4B737E]">
                Please enter the 6-digit verification code we sent to{' '}
                <strong className="text-black">
                    {param('emailOrPhoneNumber')}
                </strong>
            </span>
            <span
                className="flex cursor-pointer flex-row justify-start gap-1 text-primary-600 underline"
                onClick={() => {
                    setParam([{ name: 'form', value: FormType.getUserName }])
                }}
            >
                <Edit size="1.5rem" variant="Outline" />
                Change email or phone number
            </span>

            <div className="mx-auto w-fit justify-center">
                <label className="text-sm font-medium text-[#3E5D66]">
                    Type your 6 digit security code
                </label>
                <OtpInput
                    value={otp}
                    onChange={setOtp}
                    shouldAutoFocus
                    numInputs={6}
                    renderSeparator={<span className="w-2"></span>}
                    inputType="number"
                    renderInput={(props, index) => (
                        <input
                            {...props}
                            className={`border border-[#ACC6CD] text-xl text-[#000] placeholder:font-bold placeholder:text-[#3E5D66] focus-within:outline-none ${
                                otp?.length === 6
                                    ? isError
                                        ? '!border-error !text-error'
                                        : ''
                                    : ''
                            }`}
                            placeholder="-"
                            onInput={(e) => {
                                e.currentTarget.style.borderColor = '#3570DB'
                                e.currentTarget.style.color = '#3570DB'
                            }}
                        />
                    )}
                    inputStyle={{
                        width: 48,
                        height: 48,
                        borderRadius: 12,
                        fontSize: 20,
                    }}
                />
                {errors.code && (
                    <span className="text-red-500">{errors.code.message}</span>
                )}
            </div>
            <Button
                disabled={isPending}
                type="submit"
                className="float-right h-12 w-full rounded-[0.75rem] bg-primary-600 px-3 py-5 text-base font-semibold text-[#fff] lg:h-fit lg:px-7 lg:py-4 lg:text-lg"
            >
                Verify
            </Button>
            <span
                className="mx-auto cursor-pointer text-[#3570DB]"
                onClick={() =>
                    setParam([{ name: 'form', value: FormType.enterPassword }])
                }
            >
                Sign in with Password
            </span>
            {timeLeft === 0 ? (
                <span className="mx-auto text-[#6D6D6D]">
                    Didn’t get the code?
                    <strong
                        className="cursor-pointer text-[#3570DB]"
                        onClick={() =>
                            setParam([
                                { name: 'form', value: FormType.captchaCode },
                            ])
                        }
                    >
                        Resend
                    </strong>
                </span>
            ) : (
                <span className="mx-auto text-[#6D6D6D]">
                    Remaining time:{' '}
                    <strong className="text-black">
                        {formatTime(timeLeft)}
                    </strong>
                </span>
            )}
        </form>
    )
}
export default GetVerificationCodeForm
