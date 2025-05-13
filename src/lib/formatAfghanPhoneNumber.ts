const formatAfghanPhoneNumber = (phone: string) => {
    const digits = phone?.replace(/\D/g, '')

    if (!digits?.startsWith('93') || digits.length !== 11) {
        return 'Invalid number'
    }

    const prefix = digits?.slice(2, 4)
    const part1 = digits?.slice(4, 7)
    const part2 = digits?.slice(7, 11)

    return `( +93 ) ${prefix} ${part1} ${part2}`
}

export default formatAfghanPhoneNumber
