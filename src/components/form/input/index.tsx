'use client'
import useDir from '@/hooks/useDir'
import { type Input } from './type'
import { cn } from '@/lib/utils'

export function Input({ label, error, required, className, ...rest }: Input) {
    const dir = useDir()
    return (
        <label className="relative flex w-full flex-col gap-1.5" dir={dir}>
            <span className="flex items-center gap-1.5 text-sm font-medium text-grayscale-700">
                {label}
                {required && <span className="text-error-600">*</span>}
            </span>
            <input
                className={cn(
                    'h-10 w-full rounded-lg border border-grayscale-300 px-4 font-medium text-grayscale-950 placeholder:text-sm placeholder:text-grayscale-600 focus-within:outline-none',
                    className
                )}
                style={{
                    boxShadow: '0px 1px 2px 0px #1018280D',
                }}
                {...rest}
            />

            {error && <span className="text-xs text-red-500">{error}</span>}
        </label>
    )
}
