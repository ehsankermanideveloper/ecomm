'use client'
import useDir from '@/hooks/useDir'
import { type Input } from './type'
import { cn } from '@/lib/utils'

export function Input({
    label,
    error,
    required,
    className,
    disabled,
    ...rest
}: Input) {
    const dir = useDir()
    return (
        <label className="relative flex w-full flex-col gap-1.5" dir={dir}>
            <p
                className={cn(
                    'flex items-center gap-1.5 text-sm font-medium text-grayscale-700',
                    disabled && 'text-grayscale-500'
                )}
            >
                {label}
                {required && (
                    <span
                        className={cn(
                            'text-error-600',
                            disabled && 'text-error-400'
                        )}
                    >
                        *
                    </span>
                )}
            </p>
            <input
                disabled={disabled}
                className={cn(
                    'h-10 w-full rounded-lg border border-grayscale-300 bg-white px-4 font-medium text-grayscale-950 shadow-[0px_1px_2px_0px_#1018280D] placeholder:text-sm placeholder:text-grayscale-600 focus-within:outline-none',
                    'disabled:cursor-not-allowed disabled:border-grayscale-200 disabled:bg-grayscale-50 disabled:text-grayscale-600 disabled:shadow-none disabled:placeholder:text-grayscale-500',
                    className
                )}
                {...rest}
            />

            {error && <span className="text-xs text-red-500">{error}</span>}
        </label>
    )
}
