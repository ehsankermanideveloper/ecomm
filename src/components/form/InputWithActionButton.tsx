import { cn } from '@/lib/utils'
import { InputHTMLAttributes, ReactNode } from 'react'

type Props = {
    label?: string
    button?: ReactNode
    icon?: ReactNode
    className?: string
} & InputHTMLAttributes<HTMLInputElement>

export function InputWithActionButton({
    icon,
    label,
    button,
    className,
    ...rest
}: Props) {
    return (
        <div className={cn('relative flex w-full flex-col gap-0', className)}>
            <label className="text-sm font-medium text-[#3E5D66]">
                {label}
            </label>
            <div className="flex w-full flex-row items-center gap-2 rounded-lg border border-[#ACC6CD] px-3">
                {icon}
                <input
                    className="h-10 w-full font-normal text-[#5F8D98] focus-within:outline-none"
                    {...rest}
                />
                {button}
            </div>
        </div>
    )
}
