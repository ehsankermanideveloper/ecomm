import { ReactNode, type FC } from 'react'
import StaticHeader from '@/components/layout/server/StaticHeader'
import StaticFooter from '@/components/layout/server/StaticFooter'

interface StaticMainLayoutProps {
    children: ReactNode
    className?: string
}

const StaticMainLayout: FC<StaticMainLayoutProps> = ({
    children,
    className,
}) => {
    return (
        <div className={`relative ${className || ''}`}>
            <div className="lg:block">
                <StaticHeader />
            </div>
            <div className="min-h-screen pb-24 lg:pb-0">{children}</div>
            <StaticFooter />
        </div>
    )
}

export default StaticMainLayout
