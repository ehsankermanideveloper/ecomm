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
            {fieldTitle && (
                <span className="text-grayscale-700">{fieldTitle}</span>
            )}
            {fieldValue && (
                <span className="text-grayscale-950" dir="ltr">
                    {fieldValue}
                </span>
            )}
        </div>
    )
}
export default ShowFieldValue
