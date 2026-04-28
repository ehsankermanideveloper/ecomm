import { format as formatGregorian, formatDistanceToNow } from 'date-fns'
import { format as formatJalali } from 'date-fns-jalali'
import { toZonedTime } from 'date-fns-tz'

import { faIR } from 'date-fns/locale'
import { enUS } from 'date-fns/locale'

import { Locale } from '@/i18n/routing'

const JALALI_MONTHS: Record<Locale, string[]> = {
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
    en: [],
}

function parseDate(input: string | number | Date): Date {
    const d = input instanceof Date ? input : new Date(input)
    if (isNaN(d.getTime())) throw new Error('Invalid date')
    return d
}

function toPersianDigits(input: string) {
    return input.replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[+d])
}

function getFormatter(locale: Locale) {
    const isJalali = locale === 'fa-AF' || locale === 'ps'

    return {
        isJalali,
        localeObj: locale === 'en' ? enUS : faIR,
    }
}

/**
 * گرفتن اجزای جلالی واقعی
 */
function getJalaliParts(date: Date) {
    return {
        day: formatJalali(date, 'dd'),
        monthIndex: parseInt(formatJalali(date, 'MM')) - 1,
        year: formatJalali(date, 'yyyy'),
    }
}

function formatRelative(date: Date, locale: Locale) {
    const { localeObj } = getFormatter(locale)

    let result = formatDistanceToNow(date, {
        addSuffix: true,
        locale: localeObj,
    })

    return locale === 'en' ? result : toPersianDigits(result)
}

export function formatDate(
    input: string | number | Date,
    locale: Locale = 'fa-AF',
    options: {
        format?: string
        timeZone?: string
    } = {}
): string {
    const { format = 'dd MMMM yyyy', timeZone } = options

    const date = parseDate(input)
    const zonedDate = timeZone ? toZonedTime(date, timeZone) : date

    if (format === 'relative') {
        return formatRelative(zonedDate, locale)
    }

    const { isJalali, localeObj } = getFormatter(locale)

    // ✅ جلالی (کاملاً کنترل شده)
    if (isJalali) {
        const { day, monthIndex, year } = getJalaliParts(zonedDate)
        const month = JALALI_MONTHS[locale][monthIndex]

        let result = `${day} ${month} ${year}`

        return toPersianDigits(result)
    }

    // ✅ میلادی
    return formatGregorian(zonedDate, format, {
        locale: localeObj,
    })
}
