export default function arrayToQueryString({
    name,
    value,
}: {
    name: string
    value: string | number | (string | number)[]
}): string {
    if (typeof value === 'string' || typeof value === 'number') {
        return `${encodeURIComponent(name)}=${encodeURIComponent(value)}`
    } else {
        return value
            .map(
                (item) =>
                    `${encodeURIComponent(name)}=${encodeURIComponent(item)}`
            )
            .join('&')
    }
}
