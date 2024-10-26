type UserInfo = {
    firstName: string
    lastName: string
    email: string
    phone: string
}

export const showNameOfUser = (user: UserInfo): string | null => {
    if (user === null) return null

    const nameOfUser = `${user?.firstName} ${user?.lastName}`

    if (user?.firstName && user?.lastName) return nameOfUser
    if (user?.email) return user.email
    if (user?.phone) return user.phone
    return null
}
