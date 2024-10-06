'use client'

import { redirect } from '@/navigation'
import { selectAuth } from '@/redux/auth/authSlice'
import { useAppSelector } from '@/redux/store'
import { ReactNode } from 'react'

interface AuthorizationProps {
    children: ReactNode
}

export default function Authorization({ children }: AuthorizationProps) {
    const data = useAppSelector(selectAuth)

    if (!data?.user?.user) redirect('/auth')

    return <>{children}</>
}
