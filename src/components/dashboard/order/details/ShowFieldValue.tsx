import { cn } from '@/lib/utils'
import type { FC, ReactNode } from 'react'

interface ShowFieldValueProps {
    className?: string
    fieldTitle?: string | ReactNode
    fieldValue?: string | ReactNode
}

const ShowFieldValue: FC<ShowFieldValueProps> = ({
    className,
    fieldTitle,
    fieldValue,
}) => {
    return (
        <div
            className={cn(
                'flex flex-row items-start justify-between gap-1 text-base font-medium',
                className
            )}
        >
            {fieldTitle && <span className="text-gray-400">{fieldTitle}</span>}
            {fieldValue && <span className="text-gray-950">{fieldValue}</span>}
        </div>
    )
}
export default ShowFieldValue
