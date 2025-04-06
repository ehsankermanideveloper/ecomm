import { cn } from '@/lib/utils'
import { Eye, EyeSlash } from 'iconsax-react'
import { forwardRef, useState } from 'react'

import { InputHTMLAttributes, ReactNode } from 'react'

export type InputWithActionButton = {
    label?: ReactNode
    button?: ReactNode
    error?: string
    className?: string
    placeholder?: string
} & InputHTMLAttributes<HTMLInputElement>

const InputPassword = forwardRef<HTMLInputElement, InputWithActionButton>(
    ({ label, button, error, className, placeholder, ...rest }, ref) => {
        const [type, setType] = useState<'password' | 'text'>('password')
        return (
            <div
                className={cn('relative flex w-full flex-col gap-1', className)}
            >
                {label && (
                    <label className="text-sm font-medium text-[#3E5D66]">
                        {label}
                    </label>
                )}
                <div className="flex w-full flex-row items-center gap-2 rounded-lg border border-[#ACC6CD] bg-white px-3">
                    <input
                        type={type}
                        className="h-10 w-full font-normal text-grayscale-950 placeholder:text-[#5F8D98] focus-within:outline-none"
                        ref={ref}
                        placeholder={
                            type === 'password' ? '***********' : placeholder
                        }
                        {...rest}
                    />
                    {type === 'password' ? (
                        <Eye
                            className="cursor-pointer"
                            onClick={() => setType('text')}
                        />
                    ) : (
                        <EyeSlash
                            className="cursor-pointer"
                            onClick={() => setType('password')}
                        />
                    )}
                </div>
                {error && <span className="text-red-500">{error}</span>}
            </div>
        )
    }
)

InputPassword.displayName = 'InputPassword'

export { InputPassword }
