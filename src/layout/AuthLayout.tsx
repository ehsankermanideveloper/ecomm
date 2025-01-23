'use client'

import { AuthModal } from '@/components/auth/AuthModal'
import Modal2 from '@/components/modals/modal2'
import useLoading from '@/hooks/useLoading'
import { selectAuth } from '@/redux/auth/authSlice'
import { useRouter } from 'next/navigation'
import { useEffect, useRef, type FC, type ReactNode } from 'react'
import { useSelector } from 'react-redux'

interface AuthLayoutProps {
    children: ReactNode
}

const AuthLayout: FC<AuthLayoutProps> = ({ children }) => {
    const { setLoading } = useLoading()
    const user = useSelector(selectAuth)
    const status = user?.status
    const btnRef = useRef<HTMLButtonElement>(null)
    const { back } = useRouter()

    useEffect(() => {
        setLoading(false)
        if (status === 'loading') {
            setLoading(true)
        } else {
            setLoading(false)
        }
    }, [status])

    const handleClose = () => {
        setLoading(false)
        back()
    }

    useEffect(() => {
        if (btnRef.current && status !== 'loading' && status !== 'succeeded')
            btnRef?.current.click()
    }, [])

    return (
        <>
            {status !== 'succeeded' && (
                <Modal2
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
