import { Locale } from '@amir04lm26/react-modern-calendar-date-picker'
import moment from 'moment-jalaali'

export const calendarEN: Locale = {
    // months list by order
    months: [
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

    // week days by order
    weekDays: [
        {
            name: 'Sunday', // used for accessibility
            short: 'S', // displayed at the top of days' rows
            isWeekend: true, // is it a formal weekend or not?
        },
        {
            name: 'Monday',
            short: 'M',
        },
        {
            name: 'Tuesday',
            short: 'T',
        },
        {
            name: 'Wednesday',
            short: 'W',
        },
        {
            name: 'Thursday',
            short: 'T',
        },
        {
            name: 'Friday',
            short: 'F',
        },
        {
            name: 'Saturday',
            short: 'S',
            isWeekend: true,
        },
    ],

    // just play around with this number between 0 and 6
    weekStartingIndex: 0,

    // return a { year: number, month: number, day: number } object
    getToday(gregorainTodayObject) {
        return gregorainTodayObject
    },

    // return a native JavaScript date here
    toNativeDate(date) {
        return new Date(date.year, date.month - 1, date.day)
    },

    // return a number for date's month length
    getMonthLength(date) {
        return new Date(date.year, date.month, 0).getDate()
    },

    // return a transformed digit to your locale
    transformDigit(digit) {
        return digit
    },

    // texts in the date picker
    nextMonth: 'Next Month',
    previousMonth: 'Previous Month',
    openMonthSelector: 'Open Month Selector',
    openYearSelector: 'Open Year Selector',
    closeMonthSelector: 'Close Month Selector',
    closeYearSelector: 'Close Year Selector',
    defaultPlaceholder: 'Select...',

    // for input range value
    from: 'from',
    to: 'to',

    // used for input value when multi dates are selected
    digitSeparator: ',',

    // if your provide -2 for example, year will be 2 digited
    yearLetterSkip: 0,

    // is your language rtl or ltr?
    isRtl: false,
}

export const calendarDari: Locale = {
    // لیست ماه‌ها به ترتیب در تقویم جلالی
    months: [
        'حمل', // April
        'ثور', // May
        'جوزا', // June
        'سرطان', // July
        'اسد', // August
        'سنبله', // September
        'میزان', // October
        'عقرب', // November
        'قوس', // December
        'جدی', // January
        'دلو', // February
        'حوت', // March
    ],

    // روزهای هفته به ترتیب
    weekDays: [
        {
            name: 'شنبه', // Saturday
            short: 'ش',
            isWeekend: true, // در افغانستان، شنبه معمولاً تعطیل است
        },
        {
            name: 'یک‌شنبه', // Sunday
            short: 'ی',
        },
        {
            name: 'دوشنبه', // Monday
            short: 'د',
        },
        {
            name: 'سه‌شنبه', // Tuesday
            short: 'س',
        },
        {
            name: 'چهارشنبه', // Wednesday
            short: 'چ',
        },
        {
            name: 'پنج‌شنبه', // Thursday
            short: 'پ',
        },
        {
            name: 'جمعه', // Friday
            short: 'ج',
            isWeekend: true, // در افغانستان، جمعه تعطیل رسمی است
        },
    ],

    // شروع هفته از شنبه (0 = شنبه)
    weekStartingIndex: 0,

    // دریافت تاریخ امروز در قالب جلالی
    getToday(gregorianTodayObject) {
        const jalaaliDate = moment(gregorianTodayObject).format('jYYYY/jMM/jDD')
        const [year, month, day] = jalaaliDate.split('/').map(Number)
        return { year, month, day }
    },

    // تبدیل تاریخ جلالی به تاریخ میلادی
    toNativeDate(date) {
        return moment(
            `${date.year}-${date.month}-${date.day}`,
            'jYYYY-jMM-jDD'
        ).toDate()
    },

    // محاسبه طول ماه در تقویم جلالی
    getMonthLength(date) {
        return moment.jDaysInMonth(date.year, date.month - 1)
    },

    // تبدیل اعداد به فرمت مورد نظر (در اینجا همان اعداد لاتین)
    transformDigit(digit) {
        return digit
    },

    // متن‌های رابط کاربری در تقویم
    nextMonth: 'ماه بعدی',
    previousMonth: 'ماه قبلی',
    openMonthSelector: 'انتخاب ماه',
    openYearSelector: 'انتخاب سال',
    closeMonthSelector: 'بستن انتخاب ماه',
    closeYearSelector: 'بستن انتخاب سال',
    defaultPlaceholder: 'انتخاب کنید...',

    // برای محدوده تاریخ
    from: 'از',
    to: 'تا',

    // جداکننده برای تاریخ‌های چندگانه
    digitSeparator: '،',

    // تعداد ارقام سال (0 یعنی سال کامل نمایش داده شود)
    yearLetterSkip: 0,

    // زبان راست به چپ
    isRtl: true,
}

export const calendarPS: Locale = {
    // لیست ماه‌ها به ترتیب در تقویم جلالی به زبان پشتو
    months: [
        'وری', // حمل (April)
        'غويی', // ثور (May)
        'غبرګولی', // جوزا (June)
        'چنګاښ', // سرطان (July)
        'زمری', // اسد (August)
        'وږی', // سنبله (September)
        'تله', // میزان (October)
        'لړم', // عقرب (November)
        'لیندی', // قوس (December)
        'مرغومی', // جدی (January)
        'سلواغه', // دلو (February)
        'کب', // حوت (March)
    ],

    // روزهای هفته به ترتیب به زبان پشتو
    weekDays: [
        {
            name: 'شنبې', // Saturday
            short: 'ش',
            isWeekend: true, // در افغانستان، شنبه معمولاً تعطیل است
        },
        {
            name: 'يکشنبې', // Sunday
            short: 'ی',
            isWeekend: false,
        },
        {
            name: 'دوشنبې', // Monday
            short: 'د',
        },
        {
            name: 'سې شنبې', // Tuesday
            short: 'س',
        },
        {
            name: 'چهارشنبې', // Wednesday
            short: 'چ',
        },
        {
            name: 'پنجشنبې', // Thursday
            short: 'پ',
        },
        {
            name: 'جمعه', // Friday
            short: 'ج',
            isWeekend: true, // در افغانستان، جمعه تعطیل رسمی است
        },
    ],

    // شروع هفته از شنبه (0 = شنبه)
    weekStartingIndex: 0,

    // دریافت تاریخ امروز در قالب جلالی
    getToday(gregorianTodayObject) {
        const jalaaliDate = moment(gregorianTodayObject).format('jYYYY/jMM/jDD')
        const [year, month, day] = jalaaliDate.split('/').map(Number)
        return { year, month, day }
    },

    // تبدیل تاریخ جلالی به تاریخ میلادی
    toNativeDate(date) {
        return moment(
            `${date.year}-${date.month}-${date.day}`,
            'jYYYY-jMM-jDD'
        ).toDate()
    },

    // محاسبه طول ماه در تقویم جلالی
    getMonthLength(date) {
        return moment.jDaysInMonth(date.year, date.month - 1)
    },

    // تبدیل اعداد به فرمت مورد نظر (در اینجا همان اعداد لاتین)
    transformDigit(digit) {
        return digit
    },

    // متن‌های رابط کاربری در تقویم به زبان پشتو
    nextMonth: 'راتلونکې میاشت',
    previousMonth: 'تېره میاشت',
    openMonthSelector: 'میاشت غوره کړئ',
    openYearSelector: 'کال غوره کړئ',
    closeMonthSelector: 'د میاشتې انتخاب بند کړئ',
    closeYearSelector: 'د کال انتخاب بند کړئ',
    defaultPlaceholder: 'غوره کړئ...',

    // برای محدوده تاریخ
    from: 'له',
    to: 'تر',

    // جداکننده برای تاریخ‌های چندگانه
    digitSeparator: '،',

    // تعداد ارقام سال (0 یعنی سال کامل نمایش داده شود)
    yearLetterSkip: 0,

    // زبان راست به چپ
    isRtl: true,
}
