import { cn } from '@/lib/utils'
import { ReactElement } from 'react'

const Title = ({
    title,
    icon,
    className,
}: {
    title: string|ReactElement
    icon?: ReactElement
    className?: string
}) => {
    
    return (
        <h2
            className={cn(
                'col-span-12 my-4  flex flex-row items-center justify-center gap-2 text-base lg:text-2xl font-semibold text-grayscale-700',
                className
            )}
        >
            {icon}
            {title}
        </h2>
    )
}

export default Title
