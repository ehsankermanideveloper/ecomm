export default function toCamelCaseCase(str: string) {
    return str.replace('_', ' ').replace(/(?:^|\s)\w/g, function (match) {
        return match.toUpperCase()
    })
}
