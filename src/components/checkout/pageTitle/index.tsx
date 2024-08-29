import { cn } from '@/lib/utils'
import type { FC, ReactNode } from 'react'

interface PageTitleProps {
    title: string | ReactNode
    className?: string
}

const PageTitle: FC<PageTitleProps> = ({ title, className }) => {
    return (
        <h1
            className={cn(
                'col-span-12 p-4 pt-6 text-xl font-bold -tracking-[0.4] text-base-black lg:text-3xl',
                className
            )}
        >
            {title}
        </h1>
    )
}
export default PageTitle
