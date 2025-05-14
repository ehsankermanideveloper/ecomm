import { cn } from '@/lib/utils'
import { Danger } from 'iconsax-react'

type ShowRestrictionMessageProps = {
    message?: string
    className?: string
}

export default function ShowRestrictionMessage({
    message,
    className,
}: ShowRestrictionMessageProps) {
    if (!message) return null
    return (
        <span
            className={cn(
                'flex flex-row items-start justify-start gap-1 text-[10px] text-warning-700 lg:text-xs my-2',
                className
            )}
        >
            <Danger color="#ef233c" size={'1rem'} className="mb-1" />
            {message}
        </span>
    )
}
