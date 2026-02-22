'use client'
import useParams, { ParamsEnum } from '@/components/auth/hooks/useParams'
import type { FC } from 'react'
import GetVerificationCodeForm from '../editEmail/GetVerificationCodeForm'
import CaptchaForm from './captchaForm'
import GetPhoneNumberForm from './GetPhoneNumberForm'

interface EditPhoneNumberProps {
    handleClose?: () => void
}

export enum FormType {
    getPhonNumber = 'getUserName',
    getVerificationCode = 'getVerificationCode',
    captchaCode = 'captchaCode',
    formType = 'form',
}

const EditPhoneNumber: FC<EditPhoneNumberProps> = ({ handleClose }) => {
    const { param } = useParams()
    const formType = param(ParamsEnum.form)

    if (formType === FormType.captchaCode) return <CaptchaForm />
    if (formType === FormType.getVerificationCode)
        return <GetVerificationCodeForm handleClose={handleClose} />
    return <GetPhoneNumberForm />
}
export default EditPhoneNumber
