import { cn } from '@/lib/utils'
import { FC } from 'react'
interface ITitleProps {
    title?: string
    className?: string
}

export const Title: FC<ITitleProps> = (props) => {
    return (
        <p
            className={cn(
                'line-clamp-2 text-xs font-semibold text-grayscale-950 lg:text-base font-yakanEnNum',
                props?.className
            )}
        >
            {props?.title}
        </p>
    )
}
