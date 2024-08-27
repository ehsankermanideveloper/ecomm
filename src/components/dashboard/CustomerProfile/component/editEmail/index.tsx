'use client'
import useQueryParams from '@/hooks/useQueryParams'
import type { FC } from 'react'
import CaptchaForm from './captchaForm'
import GetEmailForm from './GetEmailForm'
import GetVerificationCodeForm from './GetVerificationCodeForm'

interface EditEmailProps {
    handleClose?: () => void
}

export enum FormType {
    getEmail = 'getUserName',
    getVerificationCode = 'getVerificationCode',
    captchaCode = 'captchaCode',
}

const EditEmail: FC<EditEmailProps> = ({ handleClose }) => {
    const { param } = useQueryParams()
    const formType = param('form')

    if (formType === FormType.captchaCode) return <CaptchaForm />
    if (formType === FormType.getVerificationCode)
        return <GetVerificationCodeForm handleClose={handleClose} />
    return <GetEmailForm />
}
export default EditEmail
