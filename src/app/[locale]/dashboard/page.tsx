'use client'
import ListsDashboard from '@/components/dashboard/lists/dashboard'
import OrderDashboard from '@/components/dashboard/order/dashboard'

export default function Dashboard() {
    return (
        <div className="flex flex-col gap-6">
            <OrderDashboard />
            <ListsDashboard />
        </div>
    )
}
