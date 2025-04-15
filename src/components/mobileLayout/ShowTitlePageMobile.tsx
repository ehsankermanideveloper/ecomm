import { cn } from '@/lib/utils'
import type { FC, ReactNode } from 'react'

interface ShowTitlePageMobileProps {
    className?: string
    children: ReactNode
}

const ShowTitlePageMobile: FC<ShowTitlePageMobileProps> = ({
    children,
    className,
}) => {
    return (
        <div className={cn('flex flex-col justify-center', className)}>
            {children}
        </div>
    )
}
export default ShowTitlePageMobile
