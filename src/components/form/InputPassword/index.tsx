import { cn } from '@/lib/utils'
import { Eye, EyeSlash } from 'iconsax-react'
import { forwardRef, useState, type FocusEventHandler } from 'react'

import { InputHTMLAttributes, ReactNode } from 'react'

export type InputWithActionButton = {
    label?: ReactNode
    button?: ReactNode
    error?: string
    className?: string
    placeholder?: string
    /** Prevents browser/password-manager autofill (profile change/create flows). */
    disableAutocomplete?: boolean
} & InputHTMLAttributes<HTMLInputElement>

const InputPassword = forwardRef<HTMLInputElement, InputWithActionButton>(
    (
        {
            label,
            button,
            error,
            className,
            placeholder,
            disableAutocomplete,
            onFocus,
            autoComplete,
            readOnly,
            ...rest
        },
        ref
    ) => {
        const [type, setType] = useState<'password' | 'text'>('password')
        const [blockAutofill, setBlockAutofill] = useState(
            Boolean(disableAutocomplete)
        )

        const handleFocus: FocusEventHandler<HTMLInputElement> = (event) => {
            if (disableAutocomplete) {
                setBlockAutofill(false)
            }
            onFocus?.(event)
        }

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
                        placeholder={placeholder}
                        ref={ref}
                        {...rest}
                        autoComplete={
                            disableAutocomplete ? 'off' : autoComplete
                        }
                        readOnly={
                            disableAutocomplete ? blockAutofill : readOnly
                        }
                        onFocus={handleFocus}
                        data-lpignore={disableAutocomplete ? 'true' : undefined}
                        data-1p-ignore={disableAutocomplete ? true : undefined}
                        data-form-type={
                            disableAutocomplete ? 'other' : undefined
                        }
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
