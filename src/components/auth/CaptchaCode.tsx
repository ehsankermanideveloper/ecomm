import { Edit } from 'iconsax-react'
import { ReactNode, useCallback, useEffect, useState, type FC } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import OtpInput from 'react-otp-input'
import { FormType } from '.'
import { Button } from '../ui/button'
import { v4 as uuidv4 } from 'uuid'
import Captcha from '../captcha'
import { InputWithActionButton } from '../form/InputWithActionButton'
import useQueryParams from '@/hooks/useQueryParama'
import { useMutation } from '@tanstack/react-query'
import { sendOTP } from '@/queries/auth'

interface CaptchaCodeProps {}

interface IFormInput {
    emailOrPhoneNumber: string
    captchaCode: string
    captchaKey: string
}
const CaptchaCode: FC<CaptchaCodeProps> = () => {
    const [otp, setOtp] = useState<string | null>()
    const [uid, setUid] = useState<string>()
    const [captcha, setCaptcha] = useState<ReactNode>()
    const { param, setParam, clear } = useQueryParams()

    const [error, setError] = useState<boolean>(false)
    const { register, handleSubmit } = useForm<IFormInput>()

    const sendOTPCode = useMutation({
        mutationFn: (data: IFormInput) =>
            sendOTP(data).then((data) => {
                setParam([
                    { name: 'form', value: FormType.getVerificationCode },
                    {
                        name: 'emailOrPhoneNumber',
                        value: param('emailOrPhoneNumber'),
                    },
                ])
            }),
    })

    useEffect(() => {
        const captcha = async () => {
            const newUid = await uuidv4()
            setCaptcha(<Captcha uid={newUid} />)
            setUid(newUid)
        }
        captcha()
    }, [])

    const onSubmit: SubmitHandler<IFormInput> = (data) => {
        sendOTPCode.mutate({
            captchaCode: data.captchaCode,
            captchaKey: uid,
            emailOrPhoneNumber: param('emailOrPhoneNumber'),
        })
    }

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col items-start justify-center gap-4"
        >
            <input value={uid} type="number" {...register('captchaKey')} />
            <span className="text-3xl font-bold">Enter verification code</span>

            {captcha}
            <InputWithActionButton
                placeholder="----"
                label="Enter Captcha Code"
                {...register('captchaCode')}
            />

            <Button
                disabled={sendOTPCode.isPending}
                type="submit"
                className="float-right h-12 w-full rounded-[12px] bg-[#3570DB] px-3 py-5 text-base font-semibold text-[#fff] lg:h-fit lg:px-7 lg:py-4 lg:text-lg"
            >
                Verify
            </Button>
        </form>
    )
}
export default CaptchaCode
