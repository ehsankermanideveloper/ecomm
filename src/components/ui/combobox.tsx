'use client'

import {
    Command,
    CommandEmpty as BaseCommandEmpty,
    CommandInput as BaseCommandInput,
    CommandItem as BaseCommandItem,
    CommandList as BaseCommandList,
} from '@/components/ui/command'
import { cn } from '@/lib/utils'
import {
    createContext,
    useContext,
    type ComponentProps,
    type FC,
    type ReactNode,
} from 'react'
import { ChevronDown } from 'lucide-react'

interface ComboboxContextValue<T> {
    items: T[]
    value: string
    onValueChange: (value: string) => void
}

const ComboboxContext = createContext<ComboboxContextValue<unknown> | null>(null)

interface ComboboxProps<T> {
    items: T[]
    value: string
    onValueChange: (value: string) => void
    children: ReactNode
    className?: string
    shouldFilter?: boolean
    isLoading?: boolean
}

const Combobox = <T,>({
    items,
    value,
    onValueChange,
    children,
    className,
    shouldFilter = false,
    isLoading = false,
}: ComboboxProps<T>) => {
    return (
        <ComboboxContext.Provider value={{ items, value, onValueChange }}>
            <Command
                shouldFilter={shouldFilter}
                className={cn(
                    'relative overflow-hidden rounded-2xl border border-grayscale-700 text-white',
                    className
                )}
            >
                {isLoading ? (
                    <span className="pointer-events-none absolute end-4 top-4">
                        <svg
                            className="h-4 w-4 animate-spin text-grayscale-400"
                            viewBox="0 0 24 24"
                            fill="none"
                        >
                            <circle
                                cx="12"
                                cy="12"
                                r="10"
                                stroke="currentColor"
                                strokeWidth="4"
                                className="opacity-30"
                            />
                            <path
                                d="M22 12a10 10 0 0 1-10 10"
                                stroke="currentColor"
                                strokeWidth="4"
                            />
                        </svg>
                    </span>
                ) : (
                    <ChevronDown className="pointer-events-none absolute end-4 top-4 h-4 w-4 text-grayscale-400" />
                )}
                {children}
            </Command>
        </ComboboxContext.Provider>
    )
}

const ComboboxInput: FC<ComponentProps<typeof BaseCommandInput>> = ({
    className,
    ...props
}) => {
    const context = useContext(ComboboxContext)
    if (!context) return null
    return (
        <BaseCommandInput
            hideIcon
            value={context.value}
            onValueChange={context.onValueChange}
            className={cn(
                'h-12 border-0 bg-transparent pe-10 text-sm text-white placeholder:text-grayscale-400',
                className
            )}
            {...props}
        />
    )
}

const ComboboxContent: FC<{ children: ReactNode; className?: string }> = ({
    children,
    className,
}) => (
    <div className={cn('max-h-52 border-t border-grayscale-700 overflow-auto', className)}>
        {children}
    </div>
)

const ComboboxEmpty: FC<ComponentProps<typeof BaseCommandEmpty>> = ({
    className,
    ...props
}) => (
    <BaseCommandEmpty className={cn('py-3 text-grayscale-400', className)} {...props} />
)

interface ComboboxListProps<T> {
    children: (item: T) => ReactNode
    className?: string
}

const ComboboxList = <T,>({ children, className }: ComboboxListProps<T>) => {
    const context = useContext(ComboboxContext)
    if (!context) return null
    return (
        <BaseCommandList className={className}>
            {(context.items as T[]).map((item) => children(item))}
        </BaseCommandList>
    )
}

const ComboboxItem: FC<ComponentProps<typeof BaseCommandItem>> = (props) => (
    <BaseCommandItem {...props} />
)

export {
    Combobox,
    ComboboxContent,
    ComboboxEmpty,
    ComboboxInput,
    ComboboxItem,
    ComboboxList,
}
