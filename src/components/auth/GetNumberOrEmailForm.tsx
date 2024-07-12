'use client'
import type { FC } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import { FormType } from '.'
import { InputWithActionButton } from '../form/InputWithActionButton'
import { Button } from '../ui/button'
import { cn } from '@/lib/utils'

interface GetNumberOrEmailFormProps {
    className?: string
    setDisplayForm: (value: FormType) => void
}

interface IFormInput {
    userName: string
}

const GetNumberOrEmailForm: FC<GetNumberOrEmailFormProps> = ({
    setDisplayForm,
    className,
}) => {
    const { register, handleSubmit } = useForm<IFormInput>()
    const onSubmit: SubmitHandler<IFormInput> = (data) => console.log(data)

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className={cn("flex flex-col items-start justify-center gap-4", className)}
        >
            <span className="text-3xl font-bold">Sign in | Sign up</span>
            <span className="text-lg font-normal text-[#4B737E]">
                Enter your email or phone number to log in or register
            </span>
            <InputWithActionButton
                placeholder="saeedkhalilabadi@gmail.com"
                label="Email or Phone number"
                {...register('userName')}
            />
            <Button
                onClick={() => setDisplayForm(FormType.getVerificationCode)}
                className="float-right h-12 w-full rounded-[12px] bg-[#3570DB] px-3 py-5 text-base font-semibold text-[#fff] lg:h-fit lg:px-7 lg:py-4 lg:text-lg"
            >
                Sign
            </Button>
        </form>
    )
}
export default GetNumberOrEmailForm
