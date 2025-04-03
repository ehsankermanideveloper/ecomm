'use client'

import { AuthModal } from '@/components/auth/AuthModal'
import Loading from '@/components/loading/Loading'
import CustomModal from '@/components/modals/CustomModal'
import useLoading from '@/hooks/useLoading'
import { useRouter } from '@/navigation'
import useUserData from '@/queries/user/useUserData'
import { useTranslations } from 'next-intl'
import { useRef, type FC, type ReactNode } from 'react'

interface AuthLayoutProps {
    children: ReactNode
}

const AuthLayout: FC<AuthLayoutProps> = ({ children }) => {
    const t = useTranslations()
    const { setLoading } = useLoading()
    const { status } = useUserData()
    const btnRef = useRef<HTMLButtonElement>(null)
    const { back } = useRouter()

    const handleClose = () => {
        setLoading(false)
        if (status !== 'succeeded') back()
    }

    if (status === 'loading') {
        return <Loading />
    }

    return status !== 'succeeded' ? (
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
    ) : (
        children
    )
}
export default AuthLayout
