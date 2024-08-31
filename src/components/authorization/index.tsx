'use client'
import { Children } from '@/_types'
import { redirect } from '@/navigation'
import { selectAuth } from '@/redux/auth/authSlice'
import { useAppSelector } from '@/redux/store'

export default function Authorization({ children }: Children) {
    const userData = useAppSelector(selectAuth)
    const user = userData?.user


    
    const status = userData?.status
    if (status === 'loading')
        return (
            <div className="flex h-screen items-center justify-center">
                Loading...
            </div>
        )

    if (status === 'failed') redirect('/auth')

    if(user == null) redirect('/auth')

    // if (status === 'succeeded') return children

    if (user) return children
}
