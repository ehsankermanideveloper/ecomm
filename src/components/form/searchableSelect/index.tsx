import { cn } from '@/lib/utils'

export interface SelectOption {
    value: string
    label: string
    searchTerms?: string
}

interface SearchableSelectProps {
    options: SelectOption[]
    value?: string
    onChange?: (option: SelectOption) => void
    placeholder?: string
    searchPlaceholder?: string
    required?: boolean
    error?: string
    disabled?: boolean
    loading?: boolean
}

export function SearchableSelect({
    options,
    value,
    onChange,
    placeholder = 'انتخاب کنید...',
    searchPlaceholder = 'جستجو...',
    required = false,
    error,
    disabled = false,
    loading = false,
}: SearchableSelectProps) {
    const selectedOption = options?.find((opt) => opt.value === value) ?? null
    const handleChange = (selectedValue: string) => {
        const option = options.find((item) => item.value === selectedValue)
        if (!option) return
        onChange?.(option)
    }

    return (
        <div className="flex flex-col gap-1">
            {placeholder && (
                <label className="text-sm font-medium text-grayscale-700">
                    {placeholder}
                    {required && <span className="ml-1 text-error-600">*</span>}
                </label>
            )}

            <select
                value={value ?? ''}
                onChange={(event) => handleChange(event.target.value)}
                disabled={disabled || loading}
                className={cn(
                    'h-11 w-full rounded-lg border bg-white px-3 py-2 text-sm font-normal outline-none',
                    !selectedOption && 'text-grayscale-400',
                    error ? 'border-error-600' : 'border-grayscale-200',
                    'disabled:cursor-default disabled:bg-grayscale-50 disabled:opacity-70'
                )}
            >
                <option value="" disabled>
                    {loading ? searchPlaceholder : placeholder}
                </option>
                {options?.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>

            {error && <p className="text-xs text-error-500">{error}</p>}
        </div>
    )
}
