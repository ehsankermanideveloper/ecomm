'use client'

import IsAuth from '@/components/auth/AuthModal'
import useUserData from '@/queries/auth/useUserData'
import type { FC, ReactNode } from 'react'

interface AuthLayoutProps {
    children: ReactNode
}

const AuthLayout: FC<AuthLayoutProps> = ({ children }) => {
    const { status } = useUserData()

    console.log({ status })

    return (
        <>
            {status === 'failed' && <IsAuth open />}
            {children}
        </>
    )
}
export default AuthLayout
