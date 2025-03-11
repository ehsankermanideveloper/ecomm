import { cn } from '@/lib/utils'
import { forwardRef } from 'react'
import { type InputWithActionButton } from './type'

const InputWithActionButton = forwardRef<
    HTMLInputElement,
    InputWithActionButton
>(({ icon, required, label, button, error, className, ...rest }, ref) => {
    return (
        <div className={cn('relative flex w-full flex-col gap-1', className)}>
            {label && (
                <label className="text-sm font-medium text-[#3E5D66]">
                    {label}
                    {required && (
                        <span className=" text-error-600">*</span>
                    )}
                </label>
            )}
            <div className="flex w-full flex-row items-center gap-2 rounded-lg border border-[#ACC6CD] px-3 bg-white">
                {icon}
                <input
                    className="h-10 w-full font-normal text-[#5F8D98] focus-within:outline-none"
                    ref={ref}
                    {...rest}
                />
                {button}
            </div>
            {error && <span className="text-red-500">{error}</span>}
        </div>
    )
})

InputWithActionButton.displayName = 'InputWithActionButton'

export { InputWithActionButton }
