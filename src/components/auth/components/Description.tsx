import { cn } from '@/lib/utils'
import type { FC, ReactNode } from 'react'

interface DescriptionProps {
    description: ReactNode
    className?: string
}

const Description: FC<DescriptionProps> = ({ description, className }) => {
    return (
        <p
            className={cn(
                'max-w-[380x] whitespace-normal break-words text-start text-sm font-normal text-grayscale-700',
                className
            )}
        >
            {description}
        </p>
    )
}
export default Description
