import { cn } from '@/lib/utils'
import DatePicker from '@amir04lm26/react-modern-calendar-date-picker'
// @ts-ignore
import 'react-modern-calendar-datepicker/lib/DatePicker.css'
import { forwardRef, useEffect, useState } from 'react'

import { DateType } from '@/_types/date'
import { Calendar } from 'iconsax-react'
import { useParams } from 'next/navigation'
import { ReactNode } from 'react'

interface CalendarLocale {
    'fa-AF': 'fa' | 'en'
    ps: 'fa' | 'en'
    en: 'fa' | 'en'
}

export type DatePickerProps = {
    label?: string
    button?: ReactNode
    icon?: ReactNode
    error?: string
    value?: DateType
    defaultDate?: DateType
    calendarPopperPosition?: 'top' | 'auto' | 'bottom'
    maximumDate?: DateType
    inputClassName?: string
    placeholder?: string
    calendarTodayClassName?: string
    calendarSelectedDayClassName?: string
    onSelectDate?: (date: DateType) => void
    className?: string
    disabled?: boolean
    required?: boolean
}

const DatePickerInput = forwardRef<HTMLInputElement, DatePickerProps>(
    ({
        defaultDate,
        icon,
        required,
        maximumDate,
        calendarSelectedDayClassName,
        calendarPopperPosition,
        calendarTodayClassName,
        onSelectDate,
        inputClassName,
        label,
        placeholder,
        button,
        error,
        value,
        className,
        disabled,
    }) => {
        const [date, setDate] = useState<DateType>()
        const [showPlaceholder, setShowPlaceholder] = useState(true)
        const { locale } = useParams()

        const calendarLocale: CalendarLocale = {
            'fa-AF': 'fa',
            ps: 'fa',
            en: 'en',
        }
        const localeCalendar =
            calendarLocale[locale as keyof CalendarLocale] || 'fa'

        useEffect(() => {
            if (date && onSelectDate) onSelectDate(date)
        }, [date])

        // When disabled becomes false, hide the placeholder after a brief delay
        useEffect(() => {
            if (!disabled) {
                const timer = setTimeout(() => setShowPlaceholder(false), 50)
                return () => clearTimeout(timer)
            }
        }, [disabled])

        return (
            <div
                className={cn(
                    'relative flex w-full flex-col gap-1 bg-transparent',
                    className
                )}
            >
                {label && (
                    <label className="text-sm font-medium text-[#3E5D66]">
                        {label}
                        {required && <span className="text-error-600">*</span>}
                    </label>
                )}
                <div
                    className={cn(
                        'flex w-full cursor-pointer flex-row items-center gap-2 rounded-lg border border-[#ACC6CD] bg-white pe-3',
                        disabled && 'cursor-not-allowed opacity-50'
                    )}
                    style={{ pointerEvents: disabled ? 'none' : 'auto' }}
                >
                    {disabled ? (
                        // Placeholder when disabled
                        <div
                            className={cn(
                                'flex h-10 flex-1 items-center px-4 text-[#5F8D98]',
                                placeholder && 'text-grayscale-400'
                            )}
                        >
                            {placeholder}
                        </div>
                    ) : (
                        <DatePicker
                            calendarPopperPosition={calendarPopperPosition}
                            inputPlaceholder={placeholder || ''}
                            wrapperClassName="w-full border-none bg-transparent border-none"
                            calendarTodayClassName="calendarToday "
                            calendarSelectedDayClassName="calendarSelectedDay "
                            inputClassName={cn(
                                'h-10 !w-full !font-normal !text-start !cursor-pointer !flex !flex-row !items-start !text-[#5F8D98] focus-within:!outline-none !bg-transparent !text-base !border-none',
                                inputClassName
                            )}
                            value={value ?? defaultDate ?? date}
                            onChange={(e) => {
                                if (e) setDate(e)
                            }}
                            maximumDate={maximumDate}
                            locale={localeCalendar}
                        />
                    )}
                    <Calendar size={'1rem'} />
                </div>
                {error && <span className="text-red-500">{error}</span>}
            </div>
        )
    }
)

DatePickerInput.displayName = 'DatePickerInput'

export { DatePickerInput }

