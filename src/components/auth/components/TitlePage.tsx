import { cn } from '@/lib/utils'
import type { FC, ReactNode } from 'react'

interface TitlePageProps {
    title: ReactNode
    className?: string
}

const TitlePage: FC<TitlePageProps> = ({ title, className }) => {
    return (
        <h1
            className={cn(
                'text-lg font-semibold text-grayscale-950',
                className
            )}
        >
            {title}
        </h1>
    )
}
export default TitlePage
