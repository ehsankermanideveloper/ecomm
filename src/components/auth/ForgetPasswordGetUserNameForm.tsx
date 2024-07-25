import { useEffect, type FC } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import { InputWithActionButton } from '../form/InputWithActionButton'
import { Button } from '../ui/button'
import { FormType } from '.'
import useQueryParams from '@/hooks/useQueryParama'
import { useMutation } from '@tanstack/react-query'
import { checkUser, typeOfAction } from '@/queries/auth'

interface ForgetPasswordGetUserNameFormProps {
    className?: string
}
interface IFormInput {
    emailOrPhoneNumber: string
}

const ForgetPasswordGetUserNameForm: FC<ForgetPasswordGetUserNameFormProps> = ({
    className,
}) => {
    const { register, handleSubmit, getValues } = useForm<IFormInput>()
    const { param, setParam } = useQueryParams()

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
        mutate({ emailOrPhoneNumber: data.emailOrPhoneNumber })
    }

    useEffect(() => {
        if (isSuccess && data?.success && data?.result?.available) {
            data.result.available === false
                ? setParam([
                      { name: 'form', value: FormType.captchaCode },
                      {
                          name: 'emailOrPhoneNumber',
                          value: getValues('emailOrPhoneNumber'),
                      },
                  ])
                : setParam([
                      {
                          name: 'emailOrPhoneNumber',
                          value: getValues('emailOrPhoneNumber'),
                      },
                      { name: 'form', value: FormType.captchaCode },
                      { name: 'type', value: typeOfAction.FORGOTPASSWORD },
                  ])
        }
    }, [isSuccess, data, error, isPending])

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col items-start justify-center gap-4"
        >
            <span className="text-3xl font-bold">Change Password</span>
            <span className="text-lg font-normal text-[#4B737E]">
                Enter your mobile number or email to change the password
            </span>
            <InputWithActionButton
                placeholder="saeedkhalilabadi@gmail.com"
                label="Email or Phone number"
                {...register('emailOrPhoneNumber')}
            />
            <Button
                disabled={isPending}
                type="submit"
                className="float-right h-12 w-full rounded-[12px] bg-[#3570DB] px-3 py-5 text-base font-semibold text-[#fff] lg:h-fit lg:px-7 lg:py-4 lg:text-lg"
            >
                Confirm
            </Button>
        </form>
    )
}
export default ForgetPasswordGetUserNameForm
