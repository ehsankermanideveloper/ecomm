'use client'
import useQueryParams from '@/hooks/useQueryParams'
import { useState, type FC } from 'react'
import CaptchaForm from './captchaForm'
import GetEmailForm from './GetEmailForm'
import GetVerificationCodeForm from './GetVerificationCodeForm'
import useParams, { ParamsEnum } from '@/components/auth/hooks/useParams'
import { FormType } from '@/components/auth/AuthModal'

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
