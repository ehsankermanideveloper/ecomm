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
                'col-span-12 my-3  flex flex-row items-center justify-start gap-2 text-lg  lg:text-2xl font-bold text-grayscale-950',
                className
            )}
        >
            {icon}
            {title}
        </h2>
    )
}

export default Title
