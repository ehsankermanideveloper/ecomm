import { InitUserDataType, LargeUserDataResult } from '@/_types/user'

interface showUserNameProps {
    user: InitUserDataType
}

const showUserName = ({ user }: showUserNameProps) => {
    if (user?.user?.firstName && user?.user?.lastName) {
        return `${user.user.firstName} ${user.user.lastName}`
    }
    if (user?.user?.phone) {
        return user.user.phone
    }
    if (user?.user?.email) {
        return user.user.email
    }
    return ''
}
export default showUserName
