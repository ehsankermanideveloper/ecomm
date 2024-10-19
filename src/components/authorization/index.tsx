'use client'
import { ReactNode, useEffect } from 'react'
import { usePathname, useRouter } from '@/navigation'
import Cookies from 'js-cookie'

interface AuthorizationProps {
    children: ReactNode
}

export default function Authorization({ children }: AuthorizationProps) {
    const router = useRouter()
    const pathname = usePathname()

    const accessToken = Cookies.get('accessToken')

    useEffect(() => {
        if (!accessToken) {
            router.replace(`/auth?backUrl=${pathname}`)
        }
    }, [accessToken, router])

    if (!accessToken) {
        return null
    }

    return <>{children}</>
}
