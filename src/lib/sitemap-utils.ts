import { format } from 'date-fns-tz'

export function getWeeklyLastMod() {
    const now = new Date()
    const dayOfWeek = now.getUTCDay()
    const daysSinceSaturday = (dayOfWeek + 1) % 7

    const lastSaturday = new Date(now)
    lastSaturday.setUTCDate(now.getUTCDate() - daysSinceSaturday)
    lastSaturday.setUTCHours(0, 0, 0, 0)

    return format(lastSaturday, "yyyy-MM-dd'T'HH:mm:ssxxx", {
        timeZone: 'Asia/Kabul',
    })
}
