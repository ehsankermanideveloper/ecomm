import type { FC, ReactNode } from 'react'
import Header from '../header'
import { cn } from '@/lib/utils'

interface MainLayoutProps {
    children: ReactNode
    className?: string
}

const MainLayout: FC<MainLayoutProps> = ({ children, className }) => {
    return (
        <div className={cn('h-full w-full', className)}>
            <Header />
            <div>{children}</div>
            footer
        </div>
    )
}
export default MainLayout
