import { cn } from '@/lib/utils'
import { type TextArea } from './type'
import { useRef, useEffect, ChangeEvent } from 'react'

export function TextArea({
    label,
    className,
    required,
    error,
    value,
    onChange,
    ...rest
}: TextArea) {
    const id = label.split(' ').join('-').toLocaleLowerCase()
    const textareaRef = useRef<HTMLTextAreaElement>(null)

    const handleChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
        onChange?.(e)
    }

    return (
        <div className="relative flex flex-col gap-1.5">
            <label
                htmlFor={id}
                className="relative flex items-center gap-1.5 text-sm font-medium text-grayscale-700"
            >
                {label}
                {required && <span className="text-error-600">*</span>}
            </label>
            <textarea
                ref={textareaRef}
                id={id}
                value={value}
                onChange={handleChange}
                className={cn(
                    'w-full resize-none rounded-lg border border-grayscale-300 p-4 font-medium text-grayscale-950 placeholder:text-sm placeholder:text-grayscale-600 focus-within:outline-none',
                    className
                )}
                style={{
                    boxShadow: '0px 1px 2px 0px #1018280D',
                    minHeight: '100px',
                }}
                {...rest}
            />
            {error && (
                <span className="mt-1 text-sm text-red-500">{error}</span>
            )}
        </div>
    )
}
