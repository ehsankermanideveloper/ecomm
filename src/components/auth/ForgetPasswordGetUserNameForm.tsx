import type { FC } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import { InputWithActionButton } from '../form/InputWithActionButton'
import { Button } from '../ui/button'
import { FormType } from '.'
import useQueryParams from '@/hooks/useQueryParama'

interface ForgetPasswordGetUserNameFormProps {
    className?: string
}
interface IFormInput {
    userName: string
}

const ForgetPasswordGetUserNameForm: FC<ForgetPasswordGetUserNameFormProps> = ({
    className,
}) => {
    const { register, handleSubmit } = useForm<IFormInput>()
    const { param, setParam } = useQueryParams()
    const onSubmit: SubmitHandler<IFormInput> = (data) => console.log(data)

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
                {...register('userName')}
            />
            <Button
                onClick={() =>
                    setParam([{ name: 'form', value: FormType.captchaCode }])
                }
                className="float-right h-12 w-full rounded-[12px] bg-[#3570DB] px-3 py-5 text-base font-semibold text-[#fff] lg:h-fit lg:px-7 lg:py-4 lg:text-lg"
            >
                Confirm
            </Button>
        </form>
    )
}
export default ForgetPasswordGetUserNameForm
