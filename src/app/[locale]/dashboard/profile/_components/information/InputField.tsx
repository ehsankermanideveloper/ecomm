import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'
import { type FC, type ReactNode, InputHTMLAttributes } from 'react'

interface IInputField extends InputHTMLAttributes<HTMLInputElement> {
    className?: string
    Icon: ReactNode
}

export const InputField: FC<IInputField> = ({ className, Icon, ...props }) => {
    return (
        <div
            className={cn(
                'flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-grayscale-700',
                className
            )}
        >
            {Icon}
            <Input {...props} className="border-none h-auto flex-1 text-grayscale-900" />
        </div>
    )
}
