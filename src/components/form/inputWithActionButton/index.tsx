import { cn } from '@/lib/utils'
import { forwardRef } from 'react'
import { type InputWithActionButton } from './type'

const InputWithActionButton = forwardRef<
    HTMLInputElement,
    InputWithActionButton
>(({ icon, required, label, button, error, className, ...rest }, ref) => {
    return (
        <div
            className={cn(
                'relative z-20 flex w-full flex-col gap-1',
                className
            )}
        >
            {label && (
                <label className="text-sm font-semibold text-grayscale-700">
                    {label}
                    {required && <span className="text-error-600">*</span>}
                </label>
            )}
            <div className="flex w-full flex-row items-center gap-2 rounded-lg border border-grayscale-300 bg-white px-3">
                {icon}
                <input
                    className="h-10 w-full font-normal text-grayscale-950 placeholder:text-sm placeholder:text-grayscale-600 focus-within:outline-none"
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
