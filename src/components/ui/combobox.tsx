'use client'

import * as React from 'react'
import { createContext, useContext, useState, type ReactNode } from 'react'

import { Check, ChevronsUpDown } from 'lucide-react'

import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import {
    Command,
    CommandEmpty,
    CommandInput,
    CommandItem,
    CommandList,
} from '@/components/ui/command'
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from '@/components/ui/popover'

/* ================= TYPES ================= */

export interface BaseItem {
    label: string
    value: string
}

interface ComboboxContextValue {
    items: BaseItem[]
    value: string
    setValue: (value: string) => void
    open: boolean
    setOpen: (open: boolean) => void
}

/* ================= CONTEXT ================= */

const ComboboxContext = createContext<ComboboxContextValue | null>(null)

/* ================= ROOT ================= */

export function Combobox({
    items,
    value,
    onValueChange,
    children,
}: {
    items: BaseItem[]
    value: string
    onValueChange: (value: string) => void
    children: ReactNode
}) {
    const [open, setOpen] = useState(false)

    return (
        <ComboboxContext.Provider
            value={{
                items,
                value,
                setValue: onValueChange,
                open,
                setOpen,
            }}
        >
            <Popover open={open} onOpenChange={setOpen}>
                {children}
            </Popover>
        </ComboboxContext.Provider>
    )
}

/* ================= TRIGGER ================= */

export function ComboboxTrigger({
    placeholder = 'Select...',
}: {
    placeholder?: string
}) {
    const ctx = useContext(ComboboxContext)
    if (!ctx) return null

    const selected = ctx.items.find((i) => i.value === ctx.value)

    return (
        <PopoverTrigger asChild>
            <Button
                variant="outline"
                role="combobox"
                aria-expanded={ctx.open}
                className="w-full justify-between"
            >
                {selected ? selected.label : placeholder}
                <ChevronsUpDown className="ml-2 h-4 w-4 opacity-50" />
            </Button>
        </PopoverTrigger>
    )
}

/* ================= CONTENT ================= */

export function ComboboxContent({
    children,
    className,
}: {
    children?: React.ReactNode
    className?: string
}) {
    return (
        <PopoverContent
            align="start"
            className={cn('w-[--radix-popover-trigger-width] p-0', className)}
        >
            <Command shouldFilter={false}>{children}</Command>
        </PopoverContent>
    )
}
