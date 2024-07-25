import useQueryParams from '@/hooks/useQueryParama'
import { Edit } from 'iconsax-react'
import { useContext, useEffect, useState, type FC } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import OtpInput from 'react-otp-input'
import { FormType } from '.'
import { Button } from '../ui/button'
import { typeOfAction, verifyOTP } from '@/queries/auth'
import { useMutation } from '@tanstack/react-query'
import { AuthContext } from '@/context/AuthContext'

interface GetVerificationCodeFormProps {}

interface IFormInput {
    emailOrPhoneNumber: string
    code: string
    type: typeOfAction
}
const GetVerificationCodeForm: FC<GetVerificationCodeFormProps> = ({}) => {
    const [otp, setOtp] = useState<string | null>()
    const { param, setParam } = useQueryParams()
    const type = param('type')

    const [error, setError] = useState<boolean>(false)
    const { register, handleSubmit, setValue } = useForm<IFormInput>()
    const { login } = useContext(AuthContext)

    const { mutate, isError, isSuccess, data ,isPending} = useMutation({
        mutationFn: verifyOTP,
    })

    const onSubmit: SubmitHandler<IFormInput> = (data) => {
        mutate({
            code: data.code,
            emailOrPhoneNumber: param('emailOrPhoneNumber'),
            type,
        })
    }

    useEffect(() => {
        setValue('code', otp)
    }, [otp])

    useEffect(() => {
        if (isSuccess && data?.result?.token && type === typeOfAction.SIGNUP)
            login(data?.result?.token)
        else if (
            isSuccess &&
            data?.result?.token &&
            type === typeOfAction.FORGOTPASSWORD
        ) {
            setParam([
                { name: 'form', value: FormType.changePassword },
                { name: 'token', value: data.result.token },
            ])
        } else console.log({ data, isError, isSuccess })

    }, [isSuccess, isError, data])

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col items-start justify-center gap-4"
        >
            <span className="text-3xl font-bold">Enter verification code</span>
            <span className="text-lg font-normal text-[#4B737E]">
                Please enter the 6-digital verification code we sent to{' '}
                <strong className="text-black">{param("emailOrPhoneNumber")}</strong>
            </span>
            <span
                className="flex cursor-pointer flex-row justify-start gap-1 text-[#3570DB] underline"
                onClick={() => {
                    setParam([{ name: 'form', value: FormType.getUserName }])
                }}
            >
                <Edit size="24" variant="Outline" />
                Change email or phone number
            </span>

            <div className="mx-auto w-fit justify-center">
                <label className="text-sm font-medium text-[#3E5D66]">
                    Type your 6 digit security code
                </label>
                <OtpInput
                    value={otp}
                    onChange={setOtp}
                    numInputs={6}
                    renderSeparator={<span className="w-2"></span>}
                    inputType="number"
                    renderInput={(props) => (
                        <input
                            {...props}
                            className={`border border-[#ACC6CD] text-xl text-[#000] placeholder:font-bold placeholder:text-[#3E5D66] focus-within:outline-none ${
                                otp?.length === 6
                                    ? error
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
            </div>
            <Button
                disabled={isPending}

                type="submit"
                className="float-right h-12 w-full rounded-[12px] bg-[#3570DB] px-3 py-5 text-base font-semibold text-[#fff] lg:h-fit lg:px-7 lg:py-4 lg:text-lg"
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
        </form>
    )
}
export default GetVerificationCodeForm
