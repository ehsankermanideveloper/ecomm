'use client'
import ListsDashboard from '@/components/dashboard/lists/dashboard'
import OrderDashboard from '@/components/dashboard/order/dashboard'
import EcommPlusLink from '@/components/dashboard/sidebar/ecommPlusLink'
import SidebarMenu from '@/components/dashboard/sidebar/menu'
import UserInfo from '@/components/dashboard/sidebar/userInfo'
import { selectAuth } from '@/redux/auth/authSlice'
import { useAppSelector } from '@/redux/store'

export default function Dashboard() {
    const { user } = useAppSelector(selectAuth)

    return (
        <div className="flex flex-col gap-3 lg:gap-6">
            <div className="flex flex-col gap-3 bg-white p-6 lg:hidden">
                <UserInfo user={user?.user} />
                <EcommPlusLink />
            </div>

            <OrderDashboard />

            <div className="hidden lg:block">
                <ListsDashboard />
            </div>

            <div className="lg:hidden">
                <SidebarMenu />
            </div>
        </div>
    )
}
