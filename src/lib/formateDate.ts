import { Locale } from '@/i18n/routing'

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

function parseDate(input: string | number | Date): Date {
    const d = input instanceof Date ? input : new Date(input)
    if (isNaN(d.getTime())) {
        throw new Error('Invalid date provided to formatDate')
    }
    return d
}

function pad(n: number): string {
    return String(n).padStart(2, '0')
}

/**
 * Safe localized date formatter (Gregorian-based)
 */
export function formatDate(
    date: string | Date | number,
    locale: Locale = 'fa-AF',
    formatStr: string = 'dd MMMM yyyy'
): string {
    const d = parseDate(date)

    const day = pad(d.getDate())
    const year = d.getFullYear()

    const monthIndex = d.getMonth()
    const monthName =
        MONTHS[locale]?.[monthIndex] ?? MONTHS['fa-AF'][monthIndex]

    return formatStr
        .replace(/dd/g, day)
        .replace(/MMMM/g, monthName)
        .replace(/yyyy/g, String(year))
}
