import {
    Select,
    SelectContent,
    SelectGroup,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'
import useDir from '@/hooks/useDir'
import { cn } from '@/lib/utils'
import { SelectProps } from '@radix-ui/react-select'
import { ReactNode } from 'react'

type Props = {
    className?: string
    placeholder?: string
    children: ReactNode
    label?: string | ReactNode
    error?: string | ReactNode
    noBorder?: boolean
    disable?: boolean
}

export default function SelectForm({
    className,
    children,
    label,
    error,
    placeholder,
    noBorder,
    disable,
    ...rest
}: Props & SelectProps) {
    const dir = useDir()
    return (
        <div
            className={cn('relative flex flex-col gap-2 rounded-lg', className)}
            dir={dir}
        >
            {label && (
                <label className="text-sm font-medium text-grayscale-700">
                    {label}
                </label>
            )}

            <Select disabled={disable ? true : false} {...rest} dir={dir}>
                <SelectTrigger
                    className={`h-11 w-full text-grayscale-700 ${
                        noBorder
                            ? 'border-none shadow-none focus:ring-0'
                            : `border ${
                                  error
                                      ? '!border-error-500'
                                      : '!border-grayscale-200'
                              }`
                    }`}
                >
                    <SelectValue placeholder={placeholder} />
                </SelectTrigger>
                <SelectContent>
                    <SelectGroup className="bg-transparent">
                        {children}
                    </SelectGroup>
                </SelectContent>
            </Select>
            {error && <span className="text-xs text-red-500">{error}</span>}
        </div>
    )
}

export { SelectItem } from '@/components/ui/select'
