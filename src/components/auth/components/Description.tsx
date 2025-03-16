import { cn } from '@/lib/utils'
import type { FC, ReactNode } from 'react'

interface DescriptionProps {
    description: ReactNode
    className?: string
}

const Description: FC<DescriptionProps> = ({ description, className }) => {
    return (
        <p
            className={cn('text-sm font-normal text-grayscale-700 text-start max-w-[300px] break-words whitespace-normal', className)}
        >
            {description}
        </p>
    )
}
export default Description
