'use client'
import { ReactNode, useEffect } from 'react'
import { usePathname } from '@/navigation'
import Cookies from 'js-cookie'
import { useParams, useRouter } from 'next/navigation'

interface AuthorizationProps {
    children: ReactNode
}

export default function Authorization({ children }: AuthorizationProps) {
    const router = useRouter()
    const { locale } = useParams()
    const pathname = usePathname()

    const accessToken = Cookies.get('accessToken')

    useEffect(() => {
        if (!accessToken) {
            router.replace(`${locale}/auth?backUrl=${pathname}`)
        }
    }, [accessToken, router])

    if (!accessToken) {
        return null
    }

    return <>{children}</>
}
