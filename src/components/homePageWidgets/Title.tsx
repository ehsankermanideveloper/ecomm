import { cn } from '@/lib/utils'
import { ElementType, ReactElement } from 'react'

const Title = ({
    title,
    icon,
    className,
    as: Component = 'h2',
}: {
    title: string | ReactElement
    icon?: ReactElement
    className?: string
    as?: ElementType
}) => {
    return (
        <Component
            className={cn(
                'col-span-12 my-3 flex flex-row items-center justify-start gap-2 text-lg font-bold text-grayscale-950 lg:text-2xl',
                className
            )}
        >
            {icon}
            {title}
        </Component>
    )
}

export default Title
