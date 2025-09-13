'use client'
import ShowDateAndTime from '@/components/ShowDateAndTime'
import BasicTable from '@/components/table/basic'
import { cn } from '@/lib/utils'
import { OrderTrackingType } from '@/queries/order/getOrderHistory'

import { ColumnDef, createColumnHelper } from '@tanstack/react-table'
import { useTranslations } from 'next-intl'
import type { FC } from 'react'

interface TrackingHistoryProps {
    data?: OrderTrackingType[]
    className?: string
}

const TrackingHistory: FC<TrackingHistoryProps> = ({ data, className }) => {
    const t = useTranslations()
    const columnHelper = createColumnHelper<OrderTrackingType>()

    const columns = [
        columnHelper.accessor('createdAt', {
            header: t('date'),
            cell: (info) =>
                info?.getValue() && (
                    <ShowDateAndTime date={info?.getValue()} ShowDate />
                ),
        }),
        columnHelper.accessor('title', {
            header: t('title'),
            cell: (info) => info?.getValue(),
        }),
        columnHelper.accessor('description', {
            header: t('descriptions'),
            cell: (info) => info?.getValue()?.content,
        }),
    ]

    return (
        <div className={cn('flex w-full flex-col justify-start', className)}>
            <p className="text-lg font-semibold text-black">
                {t('order-history')}:
            </p>
            {data && (
                <BasicTable
                    columns={columns as ColumnDef<OrderTrackingType>[]}
                    data={data}
                    currentPage={1}
                    itemsPerPage={data.length}
                    onPageChange={() => {}}
                    totalItems={data?.length}
                />
            )}
        </div>
    )
}
export default TrackingHistory
