import ShowPrice from '@/components/showPrice'
import {
    BankTransferENUM,
    BankTransferResultType,
} from '@/queries/order/useBankTransfer'

import {
    createColumnHelper,
    flexRender,
    getCoreRowModel,
    useReactTable,
} from '@tanstack/react-table'
import { format } from 'date-fns'
import type { FC } from 'react'

interface BankTransferTableProps {
    data?: BankTransferResultType[]
    className?: string
}

const BankTransferTable: FC<BankTransferTableProps> = ({ data, className }) => {
    const columnHelper = createColumnHelper<BankTransferResultType>()

    const columns = [
        columnHelper.accessor('createdAt', {
            header: 'Date & Time',
            cell: (info) => (
                <span className="text-xs text-grayscale-600">
                    {info?.getValue()
                        ? format(
                              new Date(String(info?.getValue())),
                              'dd/MMM/yyyy - hh:mmaa'
                          )
                        : 'N/A'}
                </span>
            ),
        }),
        columnHelper.accessor('transactionCode', {
            header: 'Transaction ID',
            cell: (info) => (
                <span className="text-sm text-primary-600 underline underline-offset-4">
                    {info?.getValue()}
                </span>
            ),
        }),
        columnHelper.accessor('formattedPrice', {
            header: 'Amount',
            cell: (info) => (
                <span className="text-sm font-medium text-grayscale-950">
                    <ShowPrice price={info?.getValue()} />
                </span>
            ),
        }),
        columnHelper.accessor('bankName', {
            header: 'Bank Name',
            cell: (info) => (
                <span className="text-sm font-medium text-grayscale-950">
                    {info?.getValue()}
                </span>
            ),
        }),
        columnHelper.accessor('status', {
            header: 'Status',
            cell: (info) => (
                <>
                    {info?.getValue() == BankTransferENUM.CONFIRM && (
                        <span className="rounded-md bg-success-50 px-1.5 text-xs font-medium text-success-700">
                            verify
                        </span>
                    )}

                    {info?.getValue() == BankTransferENUM.PENDING && (
                        <span className="rounded-md bg-primary-50 px-1.5 text-xs font-medium text-primary-700">
                            Pending Verification
                        </span>
                    )}

                    {info?.getValue() == BankTransferENUM.REJECT && (
                        <span className="rounded-md bg-error-50 px-1.5 text-xs font-medium text-error-700">
                            Reject
                        </span>
                    )}
                </>
            ),
        }),

        columnHelper.accessor('documents', {
            header: 'Note',
            cell: (info) => (
                <span className="text-sm font-medium text-grayscale-950">
                    {info?.getValue()?.[0]?.description}
                </span>
            ),
        }),
    ]
    const table = useReactTable({
        data: data || [],
        columns,
        getCoreRowModel: getCoreRowModel(),
    })

    return (
        <table className="w-full overflow-x-auto">
            <thead>
                {table?.getHeaderGroups()?.map((headerGroup) => (
                    <tr key={headerGroup?.id}>
                        {headerGroup?.headers?.map((header) => (
                            <th
                                key={header?.id}
                                className="px-4 py-2 text-start text-xs text-grayscale-600"
                            >
                                {header?.isPlaceholder
                                    ? null
                                    : flexRender(
                                          header?.column?.columnDef?.header,
                                          header?.getContext()
                                      )}
                            </th>
                        ))}
                    </tr>
                ))}
            </thead>
            <tbody>
                {table?.getRowModel()?.rows?.map((row) => (
                    <tr key={row?.id}>
                        {row?.getVisibleCells()?.map((cell) => (
                            <td
                                key={cell?.id}
                                className="justify-center border-t px-4 py-2 text-start text-gray-700"
                            >
                                {flexRender(
                                    cell?.column?.columnDef?.cell,
                                    cell?.getContext()
                                )}
                            </td>
                        ))}
                    </tr>
                ))}
            </tbody>
        </table>
    )
}
export default BankTransferTable
