import * as React from 'react'
import { cn } from '@/lib/utils'

export interface TextareaProps
    extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
    ({ className, value, onChange, ...props }, ref) => {
        const internalRef = React.useRef<HTMLTextAreaElement | null>(null)

        const combinedRef = React.useCallback(
            (node: HTMLTextAreaElement) => {
                internalRef.current = node
                if (typeof ref === 'function') {
                    ref(node)
                } else if (ref) {
                    ;(
                        ref as React.MutableRefObject<HTMLTextAreaElement | null>
                    ).current = node
                }
            },
            [ref]
        )

        const handleResize = React.useCallback(() => {
            const el = internalRef.current
            if (el) {
                el.style.height = 'auto'
                el.style.height = `${el.scrollHeight}px`
            }
        }, [])

        const handleInput = React.useCallback(
            (e: React.FormEvent<HTMLTextAreaElement>) => {
                handleResize()
                ;(e.target as HTMLTextAreaElement).style.height = 'auto'
                ;(e.target as HTMLTextAreaElement).style.height =
                    `${(e.target as HTMLTextAreaElement).scrollHeight}px`
            },
            [handleResize]
        )

        React.useEffect(() => {
            if (internalRef.current) {
                handleResize()
            }
        }, [handleResize, value])

        return (
            <textarea
                ref={combinedRef}
                onInput={handleInput}
                className={cn(
                    'w-full resize-none rounded-lg border border-grayscale-200 p-3 font-normal text-grayscale-700 placeholder:text-sm placeholder:text-grayscale-500 focus-within:outline-none',
                    className
                )}
                onChange={onChange}
                value={value}
                {...props}
            />
        )
    }
)
Textarea.displayName = 'Textarea'

export { Textarea }
