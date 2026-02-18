import { format, getMonth } from 'date-fns-jalali'

// Afghan (Dari/Persian Afghanistan) month names
const dariMonths = [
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

// Pashto month names
const pashtoMonths = [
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
]

// Latin/English month names
const latinMonths = [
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
]

export type LocaleType = 'fa-AF' | 'ps' | 'en'

/**
 * Format date using Afghan month names
 * @param date - The date to format (string, Date, or number)
 * @param formatStr - The format string (default: 'dd MMMM yyyy')
 * @param locale - The locale to use: 'dari' (default), 'pashto', or 'latin'
 * @returns Formatted date string with Afghan month names
 */
export function formatDate(
    date: string | Date | number,
    formatStr: string = 'dd MMMM yyyy',
    locale: LocaleType = 'fa-AF'
): string {
    const parsedDate = new Date(date)

    // Get month index from jalali date
    const monthIndex = getMonth(parsedDate)

    // Select month names based on locale
    let monthNames: string[]
    switch (locale) {
        case 'ps':
            monthNames = pashtoMonths
            break
        case 'en':
            monthNames = latinMonths
            break
        case 'fa-AF':
        default:
            monthNames = dariMonths
            break
    }

    const monthName = monthNames[monthIndex]

    // Replace MMMM with selected month name
    if (formatStr.includes('MMMM')) {
        formatStr = formatStr.replace('MMMM', monthName)
    }

    return format(parsedDate, formatStr)
}
