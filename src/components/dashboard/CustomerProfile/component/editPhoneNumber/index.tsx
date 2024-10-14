'use client'
import useQueryParams from '@/hooks/useQueryParams'
import { useUserData } from '@/queries/user/getUserData'
import type { FC } from 'react'
import CaptchaForm from './captchaForm'
import GetPhoneNumberForm from './GetPhoneNumberForm'
import GetVerificationCodeForm from './GetVerificationCodeForm'

interface EditPhoneNumberProps {
    handleClose?: () => void
}

export enum FormType {
    getPhonNumber = 'getUserName',
    getVerificationCode = 'getVerificationCode',
    captchaCode = 'captchaCode',
}

const EditPhoneNumber: FC<EditPhoneNumberProps> = ({ handleClose }) => {
    const { userData } = useUserData()
    const { param } = useQueryParams()
    const formType = param('form')

    if (formType === FormType.captchaCode) return <CaptchaForm />
    if (formType === FormType.getVerificationCode)
        return <GetVerificationCodeForm handleClose={handleClose} />
    return <GetPhoneNumberForm />
}
export default EditPhoneNumber
