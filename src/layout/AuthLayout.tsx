'use client'

import IsAuth from '@/components/auth/AuthModal'
import useUserData from '@/queries/auth/useUserData'
import type { FC, ReactNode } from 'react'

interface AuthLayoutProps {
    children: ReactNode
}

const AuthLayout: FC<AuthLayoutProps> = ({ children }) => {
    const { user } = useUserData()   
    
    return (
        <>
            <IsAuth open={user?false:true}   />
            {children}
        </>
    )
}
export default AuthLayout
