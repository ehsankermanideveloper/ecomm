export interface IUserInfo {
    firstName: string
    lastName: string
    email?: string
    phone: string
    birthday?: { day: number; month: number; year: number }
}
