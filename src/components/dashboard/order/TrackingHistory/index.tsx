import BasicTable from '@/components/table/basic'
import { cn } from '@/lib/utils'
import { OrderTrackingType } from '@/queries/order/getOrderHistory'

import { createColumnHelper } from '@tanstack/react-table'
import { format } from 'date-fns'
import type { FC } from 'react'

interface TrackingHistoryProps {
    data?: OrderTrackingType[]
    className?: string
}

const TrackingHistory: FC<TrackingHistoryProps> = ({ data, className }) => {
    const columnHelper = createColumnHelper<OrderTrackingType>()

    const columns = [
        columnHelper.accessor('createdAt', {
            header: 'Date',
            cell: (info) =>
                info?.getValue() &&
                format(new Date(info?.getValue()), 'dd / MMM / yyyy'),
        }),
        columnHelper.accessor('title', {
            cell: (info) => info?.getValue(),
        }),
        columnHelper.accessor('description', {
            cell: (info) => info?.getValue()?.content,
        }),
    ]

    return (
        <div className={cn('flex w-full flex-col justify-start', className)}>
            <p className="text-lg font-semibold text-black">Order History:</p>
            {data && (
                <BasicTable
                    columns={columns}
                    data={data ?? []}
                    currentPage={1}
                    itemsPerPage={data?.length}
                    onPageChange={() => {}}
                    totalItems={data?.length}
                />
            )}
        </div>
    )
}
export default TrackingHistory
