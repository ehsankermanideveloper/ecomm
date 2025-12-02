import { Locale } from '@/i18n/routing'
import { useLocale } from 'next-intl'
import { CalendarCustomize, CalendarCustomizeProps } from './calendar_customize'
import { cn } from '@/lib/utils'

type CustomCalendarProps = CalendarCustomizeProps & {
    minAge?: number // Year value like 2010
    maxAge?: number // Year value like 2020
    className?: string
}
const CustomCalendar = ({ minAge, maxAge, ...props }: CustomCalendarProps) => {
    const locale = useLocale() as Locale
    const isJalaali = locale === 'fa-AF' || locale === 'ps'

    return (
        <div className={cn('relative z-10 bg-white', props?.className)}>
            <CalendarCustomize
                typeDate={isJalaali ? 'jalali' : 'gregorian'}
                dir={isJalaali ? 'rtl' : 'ltr'}
                localeLanguage={locale}
                mode="single"
                captionLayout="dropdown"
                className="bg-transparent p-0"
                buttonVariant="outline"
                startMonth={minAge ? new Date(minAge, 0) : undefined}
                endMonth={maxAge ? new Date(maxAge, 11) : undefined}
                {...props}
            />
        </div>
    )
}

export default CustomCalendar
