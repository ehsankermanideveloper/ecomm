'use client'

import ListsDashboard from '@/components/dashboard/lists/dashboard'
import OrderDashboard from '@/components/dashboard/order/dashboard'
// import EcommPlusLink from '@/components/dashboard/sidebar/ecommPlusLink'
import SidebarMenu from '@/components/dashboard/sidebar/menu'
import UserInfo from '@/components/dashboard/sidebar/userInfo'
import useUserData from '@/queries/auth/useUserData'
// import dynamic from 'next/dynamic'

export default function DashboardPage() {
    const { userData } = useUserData()
    const user = userData?.data?.result?.user

    return (
        <div className="flex flex-col gap-3 lg:gap-6">
            <div className="flex flex-col gap-3 bg-white p-6 lg:hidden">
                <UserInfo user={user} />
                {/* <EcommPlusLink /> */}
            </div>

            <OrderDashboard />

            <div className="hidden lg:block">
                <ListsDashboard />
            </div>

            <div className="lg:hidden">
                <SidebarMenu userData={userData?.data?.result} />
            </div>
        </div>
    )
}
