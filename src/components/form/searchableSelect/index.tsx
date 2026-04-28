import { Button } from '@/components/ui/button'
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
} from '@/components/ui/command'
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from '@/components/ui/popover'
import { cn } from '@/lib/utils'

import { Check, ChevronDownIcon } from 'lucide-react'
import { useCallback, useState } from 'react'

export interface SelectOption {
    value: string
    label: string
    searchTerms?: string
}

interface SearchableSelectProps {
    options: SelectOption[]
    value?: string
    onChange?: (value: string) => void
    placeholder?: string
    searchPlaceholder?: string
    emptyMessage?: string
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
    emptyMessage = 'موردی یافت نشد.',
    required = false,
    error,
    disabled = false,
    loading = false,
}: SearchableSelectProps) {
    const [open, setOpen] = useState(false)

    const selectedOption = options?.find((opt) => opt.value === value) ?? null

    const handleSelect = (selectedValue: string) => {
        onChange?.(selectedValue)
        setOpen(false)
    }

    return (
        <div className="flex flex-col gap-1">
            {/* لیبل */}
            {placeholder && (
                <label className="text-sm font-medium text-grayscale-700">
                    {placeholder}
                    {required && <span className="ml-1 text-error-600">*</span>}
                </label>
            )}

            <Button
                onClick={() => {
                  handleSelect(options?.[3]?.value)
                    console.log({ selectedOption, value })
                }}
            >
                test
            </Button>

            <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                    <Button
                        variant="outline"
                        role="combobox"
                        aria-expanded={open}
                        disabled={disabled || loading}
                        className={cn(
                            'h-11 w-full justify-between rounded-lg border bg-white px-3 py-2 text-sm font-normal',
                            !value && 'text-grayscale-400',
                            error ? 'border-error-600' : 'border-grayscale-200',
                            'hover:bg-white hover:text-grayscale-950',
                            'disabled:cursor-default disabled:bg-grayscale-50 disabled:opacity-70'
                        )}
                    >
                        {selectedOption?.label ?? (
                            <span className="text-grayscale-400">
                                {placeholder}
                            </span>
                        )}
                        {loading ? (
                            <div className="h-4 w-4 animate-spin rounded-full border-2 border-grayscale-400 border-t-transparent" />
                        ) : (
                            <ChevronDownIcon className="h-4 w-4 opacity-50" />
                        )}
                    </Button>
                </PopoverTrigger>
                <PopoverContent className="w-[--radix-popover-trigger-width] p-0">
                    <Command onValueChange={(value) => console.log({ value })}>
                        <CommandInput
                            onValueChange={(value) => console.log({ value })}
                            placeholder={searchPlaceholder}
                        />
                        <CommandList>
                            <CommandEmpty>{emptyMessage}</CommandEmpty>
                            <CommandGroup>
                                {options?.map((option) => (
                                    <CommandItem
                                        key={option.value}
                                        value={option.value}
                                        onSelect={(val) => {
                                            console.log('onSelect value:', val)
                                            console.log('option:', option)
                                            handleSelect(option.value)
                                        }}
                                    >
                                        <Check
                                            className={cn(
                                                'mr-2 h-4 w-4',
                                                value === option.value
                                                    ? 'text-primary-600 opacity-100'
                                                    : 'opacity-0'
                                            )}
                                        />
                                        {option.label}
                                    </CommandItem>
                                ))}
                            </CommandGroup>
                        </CommandList>
                    </Command>
                </PopoverContent>
            </Popover>

            {error && <p className="text-xs text-error-500">{error}</p>}
        </div>
    )
}
