import { format } from 'date-fns'
import { format as formatJalali } from 'date-fns-jalali'
import { useLocale } from 'next-intl'

const monthMap: Record<string, string[]> = {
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
    'fa-IR': [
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
    ],
    ps: [
        'وری',
        'غويی',
        'غبرګولی',
        'چنګاښ',
        'زمری',
        'وږی',
        'تله',
        'لړم',
        'ليندۍ',
        'مرغومی',
        'سلواغه',
        'كب',
    ],
}

type FormatOptions = {
    dateFormat?: string // مثلا "d MMMM yyyy"
    timeFormat?: string // مثلا "h:mm a"
}

export default function useLocaleDateFNS(
    date: Date,
    options: FormatOptions = {}
) {
    const locale = useLocale()
    const months = monthMap[locale]

    const dateFormat = options.dateFormat ?? 'd MMMM yyyy'
    const timeFormat = options.timeFormat ?? 'h:mm a'

    if (months) {
        let formattedDate = dateFormat
            .replace('MMMM', months[parseInt(formatJalali(date, 'M')) - 1])
            .replace('d', formatJalali(date, 'd'))
            .replace('yyyy', formatJalali(date, 'yyyy'))

        const formattedTime = formatJalali(date, timeFormat)

        return { date: formattedDate, time: formattedTime }
    }

    // Default English
    return {
        date: format(date, dateFormat),
        time: format(date, timeFormat),
    }
}
