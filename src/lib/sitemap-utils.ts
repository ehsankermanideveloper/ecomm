import { format, toZonedTime } from 'date-fns-tz'

export function getWeeklyLastMod() {
    const timeZone = 'Asia/Kabul'

    const now = new Date()
    const zonedDate = toZonedTime(now, timeZone)

    const dayOfWeek = zonedDate.getDay() // بر اساس کابل
    const daysSinceSaturday = (dayOfWeek + 1) % 7

    const lastSaturday = new Date(zonedDate)
    lastSaturday.setDate(zonedDate.getDate() - daysSinceSaturday)

    // تنظیم روی 00:00 شنبه در کابل
    lastSaturday.setHours(0, 0, 0, 0)

    return format(lastSaturday, "yyyy-MM-dd'T'HH:mm:ssxxx", {
        timeZone,
    })
}

export function getDailyLastMod() {
    const timeZone = 'Asia/Kabul'

    const now = new Date()
    const zonedDate = toZonedTime(now, timeZone)

    // تنظیم روی 00:00 در کابل
    zonedDate.setHours(0, 0, 0, 0)

    return format(zonedDate, "yyyy-MM-dd'T'HH:mm:ssxxx", {
        timeZone,
    })
}
