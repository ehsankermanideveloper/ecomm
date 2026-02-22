'use client'

import { selectAuth } from '@/redux/auth/authSlice'
import { shallowEqual, useSelector } from 'react-redux'
import SidebarMenu from './menu'
import UserInfo from './userInfo'

export default function DashboardSidebar() {
    const data = useSelector(selectAuth, shallowEqual)

    const userData = data?.user

    return (
        <div className="rounded-2xl bg-white p-6">
            <div className="flex flex-col gap-6">
                <UserInfo user={userData?.user} />
            </div>

            <hr className="mt-5" />

            <SidebarMenu userData={userData} />
        </div>
    )
}
