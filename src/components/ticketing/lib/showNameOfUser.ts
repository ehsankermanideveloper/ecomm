import { InitUserDataType } from "@/_types/user"


type ShowNameOfUserProps = Pick<
    InitUserDataType['user'],
    'firstName' | 'lastName' | 'email' | 'phone'
>

export const showNameOfUser = (user?: Partial<ShowNameOfUserProps>) => {
    const nameOfUser = `${user?.firstName} ${user?.lastName}`
    if (nameOfUser.length > 2) return nameOfUser
    if (user?.email) return user.email
    if (user?.phone) return user.phone
    return 'loading...'
}
