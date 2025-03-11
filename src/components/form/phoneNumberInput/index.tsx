import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'
import { cn } from '@/lib/utils'
import { CountryType } from '@/queries/addresses/addresses'
import { forwardRef, InputHTMLAttributes, ReactNode } from 'react'

export type PhoneNumberInputProps = {
    label?: string
    button?: ReactNode
    countries?: CountryType[]
    icon?: ReactNode
    error?: string
    className?: string
} & InputHTMLAttributes<HTMLInputElement>

const PhoneNumberInput = forwardRef<HTMLInputElement, PhoneNumberInputProps>(
    (
        { icon, required, label, button, error, countries, className, ...rest },
        ref
    ) => {
        return (
            <div
                className={cn('relative flex w-full flex-col gap-1', className)}
            >
                {label && (
                    <label className="text-sm font-medium text-[#3E5D66]">
                        {label}
                        {required && <span className="text-error-600">*</span>}
                    </label>
                )}
                <div className="flex w-full flex-row items-center gap-2 rounded-lg border border-[#ACC6CD] bg-white px-3">
                    <Select>
                        <SelectTrigger className="w-44 border-none text-base text-grayscale-700">
                            <SelectValue placeholder="...." />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectGroup>
                                {countries?.map((country) => (
                                    <SelectItem
                                        className="text-grayscale-700"
                                        value={`${country?.countryCode} +${country?.phonePrefix}`}
                                    >{`${country?.countryCode} +${country?.phonePrefix}`}</SelectItem>
                                ))}
                            </SelectGroup>
                        </SelectContent>
                    </Select>
                    <input
                        className="h-10 w-full font-normal text-[#5F8D98] focus-within:outline-none"
                        ref={ref}
                        {...rest}
                    />
                    {button}
                </div>
                {error && <span className="text-red-500">{error}</span>}
            </div>
        )
    }
)

PhoneNumberInput.displayName = 'PhoneNumberInput'

export { PhoneNumberInput }
