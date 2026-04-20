'use client'
import useParams, { ParamsEnum } from '@/components/auth/hooks/useParams'
import type { FC } from 'react'
import GetPhoneNumberForm from './GetPhoneNumberForm'
import CaptchaForm from '@/app/[locale]/dashboard/profile/_components/editEmail/captchaForm'
import GetVerificationCodeForm from '@/app/[locale]/dashboard/profile/_components/editEmail/GetVerificationCodeForm'

interface EditPhoneNumberProps {
    handleClose?: () => void
}

export enum FormType {
    getPhonNumber = 'getUserName',
    getVerificationCode = 'getVerificationCode',
    captchaCode = 'captchaCode',
    form = 'form',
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
