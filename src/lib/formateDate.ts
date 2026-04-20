import { Locale } from '@/i18n/routing'
import { format, getMonth } from 'date-fns-jalali'

// Month dictionaries
const MONTHS: Record<Locale, string[]> = {
    'fa-AF': [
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
    ],
    ps: [
        'وری',
        'غویی',
        'غبرګولی',
        'چنګاښ',
        'زمری',
        'وږی',
        'تله',
        'لړم',
        'لیندۍ',
        'مرغومی',
        'سلواغه',
        'کب',
    ],
    en: [
        'January',
        'February',
        'March',
        'April',
        'May',
        'June',
        'July',
        'August',
        'September',
        'October',
        'November',
        'December',
    ],
}

// Safe date parser
function parseDate(input: string | number | Date): Date {
    const d = input instanceof Date ? input : new Date(input)
    if (isNaN(d.getTime())) {
        throw new Error('Invalid date provided to formatDate')
    }
    return d
}

// Escape text for date-fns format
function escapeText(text: string): string {
    return `'${text}'`
}

/**
 * Format date using localized (Afghan) month names safely
 */
export function formatDate(
    date: string | Date | number,
    locale: Locale = 'fa-AF',
    formatStr: string = 'dd MMMM yyyy'
): string {
    const parsedDate = parseDate(date)

    const monthIndex = getMonth(parsedDate)

    const monthNames = MONTHS[locale] ?? MONTHS['fa-AF']
    const monthName = monthNames[monthIndex]

    // Escape month to avoid date-fns token errors (e.g. "January" -> 'January')
    const safeMonthName = escapeText(monthName)

    // Replace MMMM safely
    const finalFormat = formatStr.includes('MMMM')
        ? formatStr.replace(/MMMM/g, safeMonthName)
        : formatStr

    return format(parsedDate, finalFormat)
}
