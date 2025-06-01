import AuthLayout from '@/layout/AuthLayout'
import dynamic from 'next/dynamic'
import type { FC, ReactNode } from 'react'

interface layoutProps {
    children: ReactNode
}

const Header = dynamic(() => import('@/components/headers/header'), {
    ssr: false,
})

const Layout: FC<layoutProps> = ({ children }) => {
    return (
        <div className="bg-grayscale-50">
            <AuthLayout>
                <Header mobile mobileMenu />
                {children}
            </AuthLayout>
        </div>
    )
}
export default Layout
