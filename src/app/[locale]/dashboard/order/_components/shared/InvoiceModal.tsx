'use client'

import Logo from '@/components/logo/logo'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table'
import ResponsiveModal from '@/components/modals/responsive-modal'
import { ReceiptText } from 'iconsax-react'
import { Download, Globe, Mail, Phone, Printer } from 'lucide-react'
import useResponsive from '@/lib/useResponsive'
import { ReactNode, useMemo } from 'react'
import { cn } from '@/lib/utils'

export interface InvoiceItem {
    description: string
    subText?: string
    quantity: number
    unitPrice: number
    amount: number
}

export interface InvoiceData {
    invoiceNumber: string
    status: 'paid' | 'pending' | 'overdue'
    issueDate: string
    dueDate: string
    customerName: string
    customerAddress: string
    customerPhone: string
    items: InvoiceItem[]
    total: number
    totalDue: number
    website?: string
    email?: string
    phone?: string
}

interface InvoiceModalProps {
    open: boolean
    onClose?: () => void
    onOpenChange?: (open: boolean) => void
    invoice: InvoiceData
    children?: ReactNode
}

const InvoiceModal = ({
    open,
    onClose,
    onOpenChange,
    invoice,
    children,
}: InvoiceModalProps) => {
    const { isDesktop: responsiveIsDesktop } = useResponsive()

    // Memoize isDesktop to prevent re-renders during state changes
    const isDesktop = useMemo(() => responsiveIsDesktop, [responsiveIsDesktop])

    const handlePrint = () => {
        window.print()
    }

    const handleDownloadPDF = () => {
        // PDF download functionality would be implemented here
    }

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'paid':
                return (
                    <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
                        Paid
                    </Badge>
                )
            case 'pending':
                return (
                    <Badge className="bg-yellow-100 text-yellow-700 hover:bg-yellow-100">
                        Pending
                    </Badge>
                )
            case 'overdue':
                return (
                    <Badge className="bg-red-100 text-red-700 hover:bg-red-100">
                        Overdue
                    </Badge>
                )
            default:
                return <Badge>{status}</Badge>
        }
    }

    // Desktop header with icon (like BankTransferReceiptModal)
    const desktopHeader = (
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-50">
            <div className="flex aspect-square w-7 items-center justify-center rounded-full bg-primary-100">
                <ReceiptText size="20" className="text-primary-600" />
            </div>
        </div>
    )

    const InvoiceContent = ({ handleClose }: { handleClose: () => void }) => (
        <div
            className={cn(
                'relative w-full',
                !isDesktop && 'flex h-full flex-col'
            )}
        >
            {/* Desktop: Header with Icon */}
            {isDesktop && <div className="mb-4">{desktopHeader}</div>}

            {/* Content */}
            <div
                className={cn(
                    'flex flex-col gap-4',
                    !isDesktop && 'flex-1 overflow-y-auto'
                )}
            >
                {/* Title - Desktop: below header, Mobile: in drawer header */}
                {isDesktop && (
                    <h2 className="text-lg font-bold text-black">Invoice</h2>
                )}
                <div className="space-y-6 rounded-xl border p-8">
                    <Logo />
                    <div className="grid grid-cols-2">
                        {/* Billing Info */}
                        <div>
                            <h3 className="mb-3 text-sm font-semibold text-foreground">
                                BILL TO
                            </h3>
                            <div className="space-y-1">
                                <p className="font-medium text-foreground">
                                    {invoice?.customerName}
                                </p>
                                <p className="text-sm text-muted-foreground">
                                    {invoice?.customerAddress}
                                </p>
                                <p className="text-sm text-muted-foreground">
                                    {invoice?.customerPhone}
                                </p>
                            </div>
                        </div>

                        {/* Invoice Details */}
                        <div className="flex flex-col gap-2">
                            <div className="flex items-center justify-between gap-2">
                                <span className="text-sm text-muted-foreground">
                                    Invoice No:
                                </span>
                                <span className="font-semibold text-foreground">
                                    {invoice.invoiceNumber}
                                </span>
                            </div>
                            <div className="flex items-center justify-between gap-2">
                                <span className="text-sm text-muted-foreground">
                                    Status:
                                </span>
                                {getStatusBadge(invoice.status)}
                            </div>
                            <div className="flex items-center justify-between gap-2">
                                <span className="text-sm text-muted-foreground">
                                    Issue Date:
                                </span>
                                <span className="text-sm text-foreground">
                                    {invoice.issueDate}
                                </span>
                            </div>
                            <div className="flex items-center justify-between gap-2">
                                <span className="text-sm text-muted-foreground">
                                    Due Date:
                                </span>
                                <span className="text-sm text-foreground">
                                    {invoice.dueDate}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Items Table */}
                    <div className="mb-8 overflow-x-auto rounded-2xl border">
                        <Table className="border-none">
                            <TableHeader>
                                <TableRow className="border-b [&_th]:border-0">
                                    <TableHead className="min-w-[200px] px-4 py-3 text-left font-semibold text-foreground">
                                        Description
                                    </TableHead>
                                    <TableHead className="px-4 py-3 text-center font-semibold text-foreground">
                                        Quantity
                                    </TableHead>
                                    <TableHead className="px-4 py-3 text-right font-semibold text-foreground">
                                        Unit Price
                                    </TableHead>
                                    <TableHead className="px-4 py-3 text-right font-semibold text-foreground">
                                        Amount
                                    </TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {invoice.items.map((item, index) => (
                                    <TableRow
                                        key={index}
                                        className="border-b [&_td]:border-0"
                                    >
                                        <TableCell className="px-4 py-4">
                                            <div>
                                                <p className="font-medium text-foreground">
                                                    {item.description}
                                                </p>
                                                {item.subText && (
                                                    <p className="text-sm text-muted-foreground">
                                                        {item.subText}
                                                    </p>
                                                )}
                                            </div>
                                        </TableCell>
                                        <TableCell className="px-4 py-4 text-center text-foreground">
                                            {item.quantity}
                                        </TableCell>
                                        <TableCell className="px-4 py-4 text-right text-foreground">
                                            ${item.unitPrice.toFixed(2)}
                                        </TableCell>
                                        <TableCell className="px-4 py-4 text-right font-medium text-foreground">
                                            ${item.amount.toFixed(2)}
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>

                    {/* Internal Footer - Total Summary */}
                    <div className="mb-8 w-3/5">
                        <div className="flex h-11 items-center justify-between rounded-t-2xl border px-4 py-2 font-semibold text-grayscale-900">
                            <span>TOTAL</span>
                            <span>${invoice.total.toFixed(2)}</span>
                        </div>
                        <div className="flex h-11 items-center justify-between rounded-b-2xl bg-grayscale-950 px-4 py-2 text-sm text-grayscale-500">
                            <span>TOTAL DUE</span>
                            <span>${invoice.totalDue.toFixed(2)}</span>
                        </div>
                    </div>

                    {/* External Footer - Contact Info */}
                    <div className="flex flex-col gap-3 pt-20">
                        <div className="flex flex-wrap items-center gap-6 border-t py-6 text-sm text-muted-foreground">
                            {invoice.website && (
                                <div className="flex items-center gap-2">
                                    <Globe className="h-4 w-4" />
                                    <a
                                        href={invoice.website}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="hover:text-foreground"
                                    >
                                        {invoice.website}
                                    </a>
                                </div>
                            )}
                            {invoice.email && (
                                <div className="flex items-center gap-2">
                                    <Mail className="h-4 w-4" />
                                    <a
                                        href={`mailto:${invoice.email}`}
                                        className="hover:text-foreground"
                                    >
                                        {invoice.email}
                                    </a>
                                </div>
                            )}
                            {invoice.phone && (
                                <div className="flex items-center gap-2">
                                    <Phone className="h-4 w-4" />
                                    <a
                                        href={`tel:${invoice.phone}`}
                                        className="hover:text-foreground"
                                    >
                                        {invoice.phone}
                                    </a>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <div
                className={cn(
                    'flex items-center gap-3 px-6 py-4',
                    !isDesktop && 'border-t border-grayscale-100'
                )}
            >
                <Button
                    variant="outline"
                    onClick={handleClose}
                    className={cn(isDesktop ? 'flex-none px-6' : 'flex-1')}
                >
                    <Printer className="h-4 w-4" />
                    Print
                </Button>
                <Button
                    onClick={handleDownloadPDF}
                    className={cn(
                        isDesktop ? 'flex-none px-6' : 'flex-1',
                        'bg-blue-600 hover:bg-blue-700'
                    )}
                >
                    <Download className="h-4 w-4" />
                    Download PDF
                </Button>
            </div>
        </div>
    )

    return (
        <ResponsiveModal
            open={open}
            onClose={onClose}
            onOpenChange={onOpenChange}
            modalName={isDesktop ? undefined : 'Invoice'}
            desktopWidth="max-w-2xl"
            desktopHeight="max-h-[90vh]"
            contentClassName="flex flex-col h-full"
        >
            {({ handleClose }) =>
                children ? (
                    <>{children}</>
                ) : (
                    <InvoiceContent handleClose={handleClose} />
                )
            }
        </ResponsiveModal>
    )
}

export default InvoiceModal
