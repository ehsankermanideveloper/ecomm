import { cn } from '@/lib/utils'
import { InputHTMLAttributes, ReactNode, forwardRef } from 'react'

type Props = {
    label?: string
    button?: ReactNode
    icon?: ReactNode
    className?: string
} & InputHTMLAttributes<HTMLInputElement>

const InputWithActionButton = forwardRef<HTMLInputElement, Props>(
    ({ icon, label, button, className, ...rest }, ref) => {
        return (
            <div className={cn('relative flex w-full flex-col gap-0', className)}>
                {label && (
                    <label className="text-sm font-medium text-[#3E5D66]">
                        {label}
                    </label>
                )}
                <div className="flex w-full flex-row items-center gap-2 rounded-lg border border-[#ACC6CD] px-3">
                    {icon}
                    <input
                        className="h-10 w-full font-normal text-[#5F8D98] focus-within:outline-none"
                        ref={ref}
                        {...rest}
                    />
                    {button}
                </div>
            </div>
        )
    }
)

InputWithActionButton.displayName = 'InputWithActionButton'

export { InputWithActionButton }
