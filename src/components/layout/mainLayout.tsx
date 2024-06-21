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
                'flex h-full w-full flex-col justify-between',
                className
            )}
        >
            <Header />
            <div className="h-full">{children}</div>
            <Footer />
        </div>
    )
}
export default MainLayout
