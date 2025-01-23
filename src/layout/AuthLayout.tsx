'use client'

import { AuthModal } from '@/components/auth/AuthModal'
import Modal2 from '@/components/modals/modal2'
import useLoading from '@/hooks/useLoading'
import useUserData from '@/queries/user/useUserData'
import { useRouter } from 'next/navigation'
import { useEffect, useRef, type FC, type ReactNode } from 'react'

interface AuthLayoutProps {
    children: ReactNode
}

const AuthLayout: FC<AuthLayoutProps> = ({ children }) => {
    const { setLoading } = useLoading()
    const { status } = useUserData()
    const btnRef = useRef<HTMLButtonElement>(null)
    const { back } = useRouter()

    useEffect(() => {
        setLoading(false)
        if (status && status === 'loading') {
            setLoading(true)
        } else {
            setLoading(false)
        }
    }, [status])

    const handleClose = () => {
        setLoading(false)
        back()
    }

    return (
        <>
            {status === 'idle' && (
                <Modal2
                    open
                    trigger={
                        <button ref={btnRef} className="hidden">
                            Open Modal
                        </button>
                    }
                    component={() => <AuthModal />}
                    modalName=""
                    className="h-[80vh] max-w-md p-0"
                    onClose={handleClose}
                />
            )}

            {children}
        </>
    )
}
export default AuthLayout
