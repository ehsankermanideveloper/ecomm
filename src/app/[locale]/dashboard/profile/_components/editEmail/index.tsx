'use client'
import { FormType } from '@/components/auth/AuthModal'
import useParams, { ParamsEnum } from '@/components/auth/hooks/useParams'
import { type FC } from 'react'
import CaptchaForm from './captchaForm'
import GetEmailForm from './GetEmailForm'
import GetVerificationCodeForm from './GetVerificationCodeForm'

interface EditEmailProps {
    handleClose?: () => void
}




const EditEmail: FC<EditEmailProps> = ({ handleClose }) => {
    const { param } = useParams()



    if (param(ParamsEnum.formType) === FormType.captchaCode)
        return <CaptchaForm />
    if (param(ParamsEnum.formType) === FormType.getVerificationCode)
        return <GetVerificationCodeForm handleClose={handleClose} />
    return <GetEmailForm />
}
export default EditEmail
