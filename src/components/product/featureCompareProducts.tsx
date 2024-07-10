import React from 'react'
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableFooter,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table'
import data from '../carousel__similar-products/data'
import Card from '../carousel__similar-products/card'

const invoices = [
    {
        invoice: 'Screen size',
        paymentStatus: 'Paid',
        totalAmount: '$250.00',
        paymentMethod: 'Credit Card',
    },
    {
        invoice: `Rear-Facing Camera`,
        paymentStatus: 'Pending',
        totalAmount: '$150.00',
        paymentMethod: 'PayPal',
    },
    {
        invoice: 'Front-Facing Camera',
        paymentStatus: 'Unpaid',
        totalAmount: '$350.00',
        paymentMethod: 'Bank Transfer',
    },
    {
        invoice: 'Memory Capacity',
        paymentStatus: 'Paid',
        totalAmount: '$450.00',
        paymentMethod: 'Credit Card',
    },
]

export default function FeatureCompareProducts() {
    return (
        <div className="mt-10">
            <h3 className="text-[2rem] font-bold leading-[2.5] text-black">
                Compare with similar items
            </h3>
            <div
                className="rounded-[1.25rem] bg-white p-4"
                style={{
                    boxShadow: '0px 4px 40px 0px #0000001A',
                }}
            >
                <Table className="">
                    <TableHeader>
                        <TableRow>
                            <TableHead>
                                <div className="w-32"></div>
                            </TableHead>
                            {Array.from({ length: 4 }).map((item, index) => (
                                <TableHead
                                    key={`compare-product-${index}`}
                                    className="h-full"
                                >
                                    <Card
                                        {...data[index]}
                                        locale="en"
                                        className="w-52"
                                    />
                                </TableHead>
                            ))}
                        </TableRow>
                    </TableHeader>
                    <TableBody className="overflow-hidden rounded-2xl">
                        {invoices.map((invoice) => (
                            <TableRow key={invoice.invoice}>
                                <TableCell>{invoice.invoice}</TableCell>
                                <TableCell>{invoice.paymentStatus}</TableCell>
                                <TableCell>{invoice.paymentMethod}</TableCell>
                                <TableCell>{invoice.paymentMethod}</TableCell>
                                <TableCell>{invoice.paymentMethod}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
    )
}
