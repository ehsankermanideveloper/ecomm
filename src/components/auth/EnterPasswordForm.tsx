import { type FC } from 'react'
import { FormType } from '.'
import { SubmitHandler, useForm } from 'react-hook-form'
import { InputWithActionButton } from '../form/InputWithActionButton'
import { Button } from '../ui/button'
import { Edit, Eye } from 'iconsax-react'
import useQueryParams from '@/hooks/useQueryParama'

interface EnterPasswordFormProps {}
interface IFormInput {
    password: string
}
const EnterPasswordForm: FC<EnterPasswordFormProps> = () => {
    const { register, handleSubmit } = useForm<IFormInput>()
    const onSubmit: SubmitHandler<IFormInput> = (data) => console.log(data)
    const { param, setParam } = useQueryParams()

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col items-start justify-center gap-4"
        >
            <span className="text-3xl font-bold">Enter your Password</span>
            <span
                className="flex cursor-pointer flex-row justify-start gap-1 text-[#3570DB] underline"
                onClick={() =>
                    setParam([{ name: 'form', value: FormType.getUserName }])
                }
            >
                <Edit size="24" variant="Outline" />
                Change email or phone number
            </span>

            <InputWithActionButton
                placeholder="Enter your password"
                type="password"
                button={<Eye className="cursor-pointer" />}
                label="Password"
                {...register('password')}
            />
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
                Forget password ?
            </span>
            <Button
                onClick={() =>
                    setParam([{ name: 'form', value: FormType.welcome }])
                }
                className="float-right h-12 w-full rounded-[12px] bg-[#3570DB] px-3 py-5 text-base font-semibold text-[#fff] lg:h-fit lg:px-7 lg:py-4 lg:text-lg"
            >
                Sign
            </Button>
            <span
                className="mx-auto cursor-pointer text-[#3570DB]"
                onClick={() =>
                    setParam([
                        { name: 'form', value: FormType.captchaCode },
                        { name: 'type', value: "SIGNIN" },
                    ])
                }
            >
                Sign in with OTP Code
            </span>
        </form>
    )
}
export default EnterPasswordForm
