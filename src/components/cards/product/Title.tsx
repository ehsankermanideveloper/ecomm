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
                'text-base font-semibold text-grayscale-950',
                props?.className
            )}
        >
            {props?.title}
        </p>
    )
}
