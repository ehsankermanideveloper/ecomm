import type { FC, ReactNode } from 'react'
import Header from '../header'
import { cn } from '@/lib/utils'
import Footer from '../footer'

interface MainLayoutProps {
    children: ReactNode
    className?: string
}

const MainLayout: FC<MainLayoutProps> = ({ children, className }) => {
    return (
        <div
            className={cn(
                'flex min-h-screen w-full flex-col justify-between',
                className
            )}
        >
            <Header lg />
            {children}
            <Footer />
        </div>
    )
}
export default MainLayout
