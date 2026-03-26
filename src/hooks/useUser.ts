'use client'

import { useAppSelector } from '@/redux/store'
import { selectAuth } from '@/redux/auth/authSlice'

/**
 * Hook برای دریافت اطلاعات کاربر لاگین شده
 */
export const useUser = () => {
    const authData = useAppSelector(selectAuth)
    const user = authData?.user?.user

    return {
        user,
        phone: user?.phone || '',
        email: user?.email || '',
        firstName: user?.firstName || '',
        lastName: user?.lastName || '',
        isLoggedIn: !!authData?.user,
    }
}

export default useUser
