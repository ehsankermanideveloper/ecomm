'use client'

import {
    ChevronDownIcon,
    ChevronLeftIcon,
    ChevronRightIcon,
} from 'lucide-react'
import * as React from 'react'
import {
    DayButton,
    getDefaultClassNames,
    DayPicker as GregorianDayPicker,
} from 'react-day-picker'
import { DayPicker as JalaliDayPicker } from 'react-day-picker/jalali'

import { Button, buttonVariants } from '@/components/ui/button'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'
import { cn } from '@/lib/utils'
import { Locale } from '@/i18n/routing'

const persianMonths = [
    'فروردین',
    'اردیبهشت',
    'خرداد',
    'تیر',
    'مرداد',
    'شهریور',
    'مهر',
    'آبان',
    'آذر',
    'دی',
    'بهمن',
    'اسفند',
]

const afghanMonths = [
    'حمل',
    'ثور',
    'جوزا',
    'سرطان',
    'اسد',
    'سنبله',
    'میزان',
    'عقرب',
    'قوس',
    'جدی',
    'دلو',
    'حوت',
]

const pashtoMonths = [
    'وری',
    'غویی',
    'غبرګولی',
    'چنګاښ',
    'زمری',
    'وږی',
    'تله',
    'لړم',
    'لیندی',
    'مرغومی',
    'سلواغه',
    'کب',
]

const formatMonth = {
    'fa-IR': persianMonths,
    'fa-AF': afghanMonths,
    ps: pashtoMonths,
    en: [],
}

export type CalendarCustomizeProps = React.ComponentProps<
    typeof JalaliDayPicker
> & {
    buttonVariant?: React.ComponentProps<typeof Button>['variant']
    typeDate?: 'gregorian' | 'jalali'
    localeLanguage?: Locale
}

function CalendarCustomize({
    className,
    classNames,
    showOutsideDays = true,
    captionLayout = 'label',
    buttonVariant = 'ghost',
    formatters,
    components,
    typeDate = 'gregorian',
    localeLanguage = 'en',
    ...props
}: CalendarCustomizeProps) {
    let ComponentDayPicker =
        typeDate === 'jalali' ? JalaliDayPicker : GregorianDayPicker

    const defaultClassNames = getDefaultClassNames()
    const formatMonths = formatMonth[localeLanguage]

    return (
        <ComponentDayPicker
            showOutsideDays={showOutsideDays}
            className={cn(
                'group/calendar bg-white p-3',
                String.raw`rtl:**:[.rdp-button_next>svg]:rotate-180`,
                String.raw`rtl:**:[.rdp-button_previous>svg]:rotate-180`,
                className
            )}
            captionLayout={captionLayout}
            formatters={{
                formatMonthDropdown: (date) =>
                    formatMonths[date.getMonth()] ||
                    date.toLocaleString('default', { month: 'short' }),
                ...formatters,
            }}
            classNames={{
                root: cn('w-fit', defaultClassNames.root),
                months: cn(
                    'flex gap-4 flex-col md:flex-row relative z-[9999]',
                    defaultClassNames.months
                ),
                month: cn(
                    'flex flex-col w-full gap-4',
                    defaultClassNames.month
                ),
                month_grid: cn(
                    'rounded-md border-grayscale-200',
                    defaultClassNames.month_grid
                ),
                nav: cn(
                    'flex items-center gap-1 w-full absolute top-0 inset-x-0 justify-between',
                    defaultClassNames.nav
                ),
                button_previous: cn(
                    buttonVariants({ variant: buttonVariant }),
                    'size-(--cell-size) p-0 select-none',
                    defaultClassNames.button_previous
                ),
                button_next: cn(
                    buttonVariants({ variant: buttonVariant }),
                    'size-(--cell-size) p-0 select-none',
                    defaultClassNames.button_next
                ),
                month_caption: cn(
                    'flex items-center justify-center h-(--cell-size) w-full text-grayscale-700 font-semibold',
                    defaultClassNames.month_caption
                ),
                dropdowns: cn(
                    'w-full flex items-center text-sm font-medium justify-center h-(--cell-size) gap-1.5 text-grayscale-700 rtl:flex-row-reverse',
                    defaultClassNames.dropdowns
                ),
                dropdown_root: cn(
                    'relative border border-grayscale-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500',
                    defaultClassNames.dropdown_root
                ),
                dropdown: cn(
                    'absolute bg-white inset-0 opacity-0',
                    defaultClassNames.dropdown
                ),
                caption_label: cn(
                    'select-none font-medium text-grayscale-700',
                    captionLayout === 'label'
                        ? 'text-sm'
                        : 'rounded-md pl-2 pr-1 flex items-center gap-1 text-sm h-8 [&>svg]:size-3.5',
                    defaultClassNames.caption_label
                ),
                table: 'w-full border-collapse',
                weekdays: cn('flex', defaultClassNames.weekdays),
                weekday: cn(
                    'text-grayscale-500 flex-1 font-medium text-center text-xs select-none last:border-e-0',
                    defaultClassNames.weekday
                ),
                week: cn(
                    'flex w-full my-1 gap-1 px-1 border-b-0',
                    defaultClassNames.week
                ),
                week_number_header: cn(
                    'select-none w-(--cell-size) text-grayscale-500',
                    defaultClassNames.week_number_header
                ),
                week_number: cn(
                    'text-xs select-none text-grayscale-500',
                    defaultClassNames.week_number
                ),
                day: cn(
                    'relative w-full h-full p-0 text-center aspect-square select-none border rounded-md',
                    defaultClassNames.day
                ),
                range_start: cn(
                    'rounded-s-md bg-primary-600 text-white',
                    defaultClassNames.range_start
                ),
                range_middle: cn(
                    'rounded-none bg-primary-200 text-primary-900',
                    defaultClassNames.range_middle
                ),
                range_end: cn(
                    'rounded-r-md bg-primary-600 text-white',
                    defaultClassNames.range_end
                ),
                today: cn(
                    'bg-yellow-300 text-black rounded-md',
                    defaultClassNames.today
                ),
                outside: cn(
                    'text-grayscale-400 aria-selected:text-grayscale-400',
                    defaultClassNames.outside
                ),
                disabled: cn(
                    'text-grayscale-400 opacity-50',
                    defaultClassNames.disabled
                ),
                hidden: cn('invisible', defaultClassNames.hidden),
                ...classNames,
            }}
            components={{
                Root: ({ className, rootRef, ...props }) => {
                    return (
                        <div
                            ref={rootRef}
                            className={cn(className)}
                            {...props}
                        />
                    )
                },
                Chevron: ({ className, orientation, ...props }) => {
                    if (orientation === 'left') {
                        return (
                            <ChevronLeftIcon
                                className={cn(
                                    'size-4 rtl:rotate-180',
                                    className
                                )}
                                {...props}
                            />
                        )
                    }

                    if (orientation === 'right') {
                        return (
                            <ChevronRightIcon
                                className={cn(
                                    'size-4 rtl:rotate-180',
                                    className
                                )}
                                {...props}
                            />
                        )
                    }

                    return (
                        <ChevronDownIcon
                            className={cn('size-4', className)}
                            {...props}
                        />
                    )
                },
                DayButton: CalendarDayButton,

                ...components,
            }}
            {...props}
        />
    )
}

function CalendarDayButton({
    className,
    day,
    modifiers,
    ...props
}: React.ComponentProps<typeof DayButton>) {
    const defaultClassNames = getDefaultClassNames()

    const ref = React.useRef<HTMLButtonElement>(null)
    React.useEffect(() => {
        if (modifiers.focused) ref.current?.focus()
    }, [modifiers.focused])

    return (
        <Button
            ref={ref}
            variant="ghost"
            size="icon"
            data-day={day.date.toLocaleDateString()}
            data-selected-single={
                modifiers.selected &&
                !modifiers.range_start &&
                !modifiers.range_end &&
                !modifiers.range_middle
            }
            data-range-start={modifiers.range_start}
            data-range-end={modifiers.range_end}
            data-range-middle={modifiers.range_middle}
            className={cn(
                // Single selected
                'data-[selected-single=true]:bg-primary-600 data-[selected-single=true]:text-white',

                // Range start/end
                'data-[range-start=true]:bg-primary-600 data-[range-start=true]:text-white',
                'data-[range-end=true]:bg-primary-600 data-[range-end=true]:text-white',

                // Range middle
                'data-[range-middle=true]:bg-primary-200 data-[range-middle=true]:text-primary-900',

                // Hover & Focus
                'hover:bg-grayscale-200 focus:ring-2 focus:ring-primary-500',

                // Base styling
                'aspect-square w-full font-normal text-grayscale-700 [&>span]:text-xs [&>span]:opacity-70',

                defaultClassNames.day,
                className
            )}
            {...props}
        />
    )
}

export { CalendarCustomize, CalendarDayButton }
