import * as React from 'react'
import { cn } from '@/lib/utils'

export interface TextareaProps
    extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
    ({ className, ...props }, ref) => {
        const internalRef = React.useRef<HTMLTextAreaElement | null>(null)
        const combinedRef = (node: HTMLTextAreaElement) => {
            internalRef.current = node
            if (typeof ref === 'function') {
                ref(node)
            } else if (ref) {
                ;(
                    ref as React.MutableRefObject<HTMLTextAreaElement | null>
                ).current = node
            }
        }

        const handleResize = () => {
            const el = internalRef.current
            if (el) {
                el.style.height = 'auto'
                el.style.height = `${el.scrollHeight}px`
            }
        }

        React.useEffect(() => {
            handleResize()
        }, [internalRef?.current?.value])

        return (
            <textarea
                ref={combinedRef}
                onInput={handleResize}
                className={cn(
                    'w-full resize-none rounded-lg border border-grayscale-200 p-3 font-normal placeholder:text-sm text-grayscale-700 placeholder:text-grayscale-500 focus-within:outline-none',
                    className
                )}
                rows={1}
                {...props}
            />
        )
    }
)
Textarea.displayName = 'Textarea'

export { Textarea }
