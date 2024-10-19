import type { FC, ReactNode } from 'react'
import { cn } from '@/lib/utils'
import Footer from '../footer'
import Header from '../headers/header'

interface MainLayoutProps {
    children: ReactNode
    className?: string
}

const MainLayout: FC<MainLayoutProps> = ({ children, className }) => {
    return (
        <div
            className={cn(
                'flex min-h-screen w-full flex-col justify-between scroll-pb-10',
                className
            )}
        >
            <Header lg />
            <div className="pb-24 lg:pb-0">{children}</div>
            <Footer />
        </div>
    )
}
export default MainLayout
