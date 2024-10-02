'use client'
import { Children } from '@/_types'
import { redirect } from '@/navigation'
import { selectAuth } from '@/redux/auth/authSlice'
import { useAppSelector } from '@/redux/store'

export default function Authorization({ children }: Children) {
    const userData = useAppSelector(selectAuth)

    if (userData?.status === 'loading')
        return (
            <div className="flex h-screen items-center justify-center">
                Loading...
            </div>
        )

    if (userData?.status === 'failed') redirect('/auth')

    if (userData?.user == null) redirect('/auth')

    // if (status === 'succeeded') return children

    if (userData?.user) return children
}
