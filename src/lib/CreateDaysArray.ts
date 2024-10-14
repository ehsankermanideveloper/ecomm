import { getDaysInMonth } from 'date-fns'

export const createDaysArray = ({
    year,
    month,
}: {
    year: number
    month: number
}) => {
    // Get the number of days in the month
    const daysInMonth = getDaysInMonth(new Date(year, month, 1))

    // Create an array with numbers from 1 to daysInMonth
    const daysArray = Array.from({ length: daysInMonth }, (_, i) => i + 1)

    return daysArray
}

export const monthsArray = Array.from({ length: 12 }, (_, i) => i + 1)

export const yearsArray = () => {
    const endYear = 2015
    const startYear = 1920

    return Array.from(
        { length: endYear - startYear + 1 },
        (_, i) => endYear - i
    )
}
