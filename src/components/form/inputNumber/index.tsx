'use client'
import { useId } from 'react'
import { type Input } from './type'
import disableOnWheel from '@/lib/disableOnWheel'
import { cn } from '@/lib/utils'
import useDir from '@/hooks/useDir'

export function InputNumber({ label, error, ...rest }: Input) {
    const id = useId()
    const dir = useDir()

    return (
        <div className="relative flex flex-col gap-2" dir={dir}>
            <label
                htmlFor={id}
                className="text-sm font-medium text-grayscale-700"
            >
                {label}
            </label>
            <input
                id={id}
                type="text"
                // min={1}
                // pattern="[0-9]*"
                onFocus={disableOnWheel}
                onKeyDown={(e) => {
                    if (
                        !/^\d$/.test(e.key) &&
                        e.key !== '.' &&
                        e.key !== 'Backspace' &&
                        e.key !== 'ArrowLeft' &&
                        e.key !== 'ArrowRight'
                    ) {
                        e.preventDefault()
                    }
                }}
                className={cn(
                    'h-11 w-full rounded-lg border px-3 text-sm font-normal text-grayscale-700 focus-within:outline-none',
                    error ? 'border-red-500' : 'border-grayscale-200'
                )}
                {...rest}
            />

            {error && <span className="text-sm text-red-500">{error}</span>}
        </div>
    )
}
