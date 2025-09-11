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
import moment from 'moment-jalaali'
import { useLocale, useTranslations } from 'next-intl'
import type { FC } from 'react'

interface BankTransferTableProps {
    data?: BankTransferResultType[]
    className?: string
}

const BankTransferTable: FC<BankTransferTableProps> = ({ data, className }) => {
    const locale = useLocale()
    const t = useTranslations()
    const columnHelper = createColumnHelper<BankTransferResultType>()

    const columns = [
        columnHelper.accessor('transactionDate', {
            header: t('date-time'),
            cell: (info) => {
                const date = info?.getValue()
                return (
                    <span className="text-xs text-grayscale-600" dir="ltr">
                        {date
                            ? moment(date).format(
                                  locale === 'ps' || locale === 'fa-AF'
                                      ? 'jYYYY/jMM/jDD - HH:mm A'
                                      : 'YYYY/MMM/DD - HH:mm A'
                              )
                            : 'N/A'}
                    </span>
                )
            },
        }),
        columnHelper.accessor('transactionCode', {
            header: t('transaction-id'),
            cell: (info) => (
                <span className="text-sm text-primary-600 underline underline-offset-4">
                    {info?.getValue()}
                </span>
            ),
        }),
        columnHelper.accessor('formattedPrice', {
            header: t('amount'),
            cell: (info) => (
                <span className="text-sm font-medium text-grayscale-950">
                    <ShowPrice price={info?.getValue()} />
                </span>
            ),
        }),
        columnHelper.accessor('recordPayment', {
            header: t('confirmed-amount'),
            cell: ({ row: { original } }) => {
                const priceCurrency = original?.formattedPrice?.fixed?.currency
                const confirmPrice = original?.recordPayment?.amount

                if (!confirmPrice || 0 === Number(confirmPrice))
                    return (
                        <span className="text-sm font-medium text-gray-700">
                            0
                        </span>
                    )
                return (
                    <span className="text-sm font-medium text-success-600">
                        {confirmPrice} {priceCurrency?.symbol}
                    </span>
                )
            },
        }),
        columnHelper.accessor('bankName', {
            header: t('bank-name'),
            cell: (info) => (
                <span className="text-sm font-medium text-grayscale-950">
                    {info?.getValue()}
                </span>
            ),
        }),
        columnHelper.accessor('status', {
            header: t('status'),
            cell: (info) => (
                <>
                    {info?.getValue() == BankTransferENUM.CONFIRM && (
                        <span className="rounded-md bg-success-50 px-1.5 text-xs font-medium text-success-700">
                            {t('verify')}
                        </span>
                    )}

                    {info?.getValue() == BankTransferENUM.PENDING && (
                        <span className="rounded-md bg-primary-50 px-1.5 text-xs font-medium text-primary-700">
                            {t('pending-verification')}
                        </span>
                    )}

                    {info?.getValue() == BankTransferENUM.REJECT && (
                        <span className="rounded-md bg-error-50 px-1.5 text-xs font-medium text-error-700">
                            {t('reject')}
                        </span>
                    )}
                </>
            ),
        }),

        columnHelper.accessor('documents', {
            header: t('note'),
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
