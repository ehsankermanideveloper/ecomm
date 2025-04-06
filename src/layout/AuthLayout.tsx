'use client'

import { AuthModal, FormType } from '@/components/auth/AuthModal'
import useParams, { ParamsEnum } from '@/components/auth/hooks/useParams'
import CustomModal from '@/components/modals/CustomModal'
import useLoading from '@/hooks/useLoading'
import useLocale from '@/hooks/useLocale'
import useUserData from '@/queries/user/useUserData'
import { useTranslations } from 'next-intl'
import { useRouter } from 'next/navigation'

import { useRef, type FC, type ReactNode } from 'react'
interface AuthLayoutProps {
    children: ReactNode
}

const AuthLayout: FC<AuthLayoutProps> = ({ children }) => {
    const t = useTranslations()
    const { setLoading } = useLoading()
    const { locale } = useLocale()
    const { status } = useUserData()
    const btnRef = useRef<HTMLButtonElement>(null)
    const { push, back } = useRouter()
    const { param } = useParams()

    const formType = param(ParamsEnum.formType)

    const handleClose = async () => {
        setLoading(false)
        back()
        push(`/${locale?.localeCode}`)
    }
    return (
        <>
            {(status !== 'succeeded' ||
                formType === FormType.welcome ||
                formType === FormType.setPassword ||
                formType === FormType.AddEmailAddress ||
                formType === FormType.verifyEmail ||
                formType === FormType.verifyMobile) && (
                <CustomModal
                    open
                    trigger={
                        <button ref={btnRef} className="hidden">
                            Open Modal
                        </button>
                    }
                    component={(props) => (
                        <AuthModal onClose={props.handleClose} />
                    )}
                    modalName=""
                    className="h-full w-full p-0 lg:h-fit lg:w-fit"
                    onClose={handleClose}
                />
            )}
            return !userData ? (
            <CustomModal
                open
                trigger={
                    <button ref={btnRef} className="hidden">
                        {t('open-modal')}
                    </button>
                }
                component={() => <AuthModal />}
                modalName=""
                className="h-[80vh] max-w-md p-0"
                onClose={handleClose}
            />
            ) : ( children )
        </>
    )
}
export default AuthLayout
